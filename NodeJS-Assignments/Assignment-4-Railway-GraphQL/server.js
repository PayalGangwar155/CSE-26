const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const schema = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }

  type Train { id: ID!, trainNumber: String!, name: String!, source: String!, destination: String!, availableSeats: Int! }
  type Passenger { id: ID!, name: String!, age: Int!, bookings: [Booking!]! }
  type Booking { pnr: ID!, train: Train!, passenger: Passenger!, seatClass: SeatClass!, status: String! }

  input BookingInput { trainId: ID!, passengerName: String!, age: Int!, seatClass: SeatClass! }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: ID!): Booking
  }
  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: ID!): Booking!
  }
`);

const trains = [
  { id: '1', trainNumber: '12004', name: 'Shatabdi Express', source: 'New Delhi', destination: 'Lucknow', availableSeats: 50 },
  { id: '2', trainNumber: '14208', name: 'Padmavat Express', source: 'Delhi', destination: 'Moradabad', availableSeats: 2 },
  { id: '3', trainNumber: '12430', name: 'Lucknow Mail', source: 'New Delhi', destination: 'Lucknow', availableSeats: 0 }
];
const passengers = [];
const bookings = [];

const fail = (message, code) => new GraphQLError(message, null, null, null, null, null, { code });
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

// Nested fields are resolved only when a query asks for them
const toPassenger = (p) => ({ ...p, bookings: () => bookings.filter((b) => b.passengerId === p.id).map(toBooking) });
const toBooking = (b) => ({
  pnr: b.pnr,
  seatClass: b.seatClass,
  status: b.status,
  train: () => trains.find((t) => t.id === b.trainId),
  passenger: () => toPassenger(passengers.find((p) => p.id === b.passengerId))
});

function newPNR() {
  let pnr;
  do { pnr = String(Math.floor(1e9 + Math.random() * 9e9)); } while (bookings.some((b) => b.pnr === pnr));
  return pnr;
}

const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter((t) => same(t.source, source) && same(t.destination, destination)),

  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) throw fail(`No booking found for PNR ${pnr}`, 'PNR_NOT_FOUND');
    return toBooking(booking);
  },

  bookTicket: ({ input }) => {
    const { trainId, passengerName, age, seatClass } = input;
    const train = trains.find((t) => t.id === trainId);
    if (!train) throw fail(`Train ${trainId} not found`, 'TRAIN_NOT_FOUND');
    if (!passengerName.trim() || age <= 0) throw fail('Passenger name and a positive age are required', 'BAD_INPUT');
    if (train.availableSeats <= 0) throw fail(`No seats available on ${train.name}`, 'NO_SEATS');

    let passenger = passengers.find((p) => same(p.name, passengerName) && p.age === age);
    if (!passenger) {
      passenger = { id: String(passengers.length + 1), name: passengerName.trim(), age };
      passengers.push(passenger);
    }
    train.availableSeats -= 1;
    const booking = { pnr: newPNR(), trainId, passengerId: passenger.id, seatClass, status: 'CONFIRMED' };
    bookings.push(booking);
    return toBooking(booking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) throw fail(`No booking found for PNR ${pnr}`, 'PNR_NOT_FOUND');
    if (booking.status === 'CANCELLED') throw fail('Ticket is already cancelled', 'ALREADY_CANCELLED');
    booking.status = 'CANCELLED';
    trains.find((t) => t.id === booking.trainId).availableSeats += 1;
    return toBooking(booking);
  }
};

const app = express();
const PORT = process.env.PORT || 4000;
app.use('/graphql', graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true,
  customFormatErrorFn: (e) => ({ message: e.message, path: e.path, extensions: e.extensions })
}));
app.listen(PORT, () => console.log(`GraphiQL at http://localhost:${PORT}/graphql`));
