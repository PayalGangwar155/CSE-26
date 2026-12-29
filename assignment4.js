const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema, GraphQLError } = require("graphql");

// ---------- Data (in memory) ----------
const trains = [
  { id: "1", trainNumber: "12951", name: "Mumbai Rajdhani", source: "Delhi", destination: "Mumbai", availableSeats: 3 },
  { id: "2", trainNumber: "12002", name: "Bhopal Shatabdi", source: "Delhi", destination: "Agra", availableSeats: 50 },
  { id: "3", trainNumber: "12309", name: "Patna Rajdhani", source: "Patna", destination: "Delhi", availableSeats: 0 },
];
const passengers = [];
const bookings = [];

// ---------- Schema ----------
const schema = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: String!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: String!
  }

  input BookingInput {
    trainId: ID!
    passengerName: String!
    age: Int!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: String!): Booking!
  }
`);

// ---------- Helpers ----------
const fail = (message, code) =>
  new GraphQLError(message, null, null, null, null, null, { code });

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

const findBooking = (pnr) => {
  const booking = bookings.find((b) => b.pnr === pnr);
  if (!booking) throw fail(`No booking found for PNR ${pnr}`, "PNR_NOT_FOUND");
  return booking;
};

// Adds nested train and passenger objects to a booking
const toBooking = (b) => ({
  pnr: b.pnr,
  seatClass: b.seatClass,
  status: b.status,
  train: () => trains.find((t) => t.id === b.trainId),
  passenger: () => toPassenger(passengers.find((p) => p.id === b.passengerId)),
});

const toPassenger = (p) => ({
  ...p,
  bookings: () => bookings.filter((b) => b.passengerId === p.id).map(toBooking),
});

const newPNR = () => {
  let pnr;
  do pnr = String(Math.floor(1000000000 + Math.random() * 9000000000));
  while (bookings.some((b) => b.pnr === pnr));
  return pnr;
};

// ---------- Resolvers ----------
const root = {
  searchTrains: ({ source, destination }) =>
    trains.filter((t) => same(t.source, source) && same(t.destination, destination)),

  bookingByPNR: ({ pnr }) => toBooking(findBooking(pnr)),

  bookTicket: ({ input }) => {
    const { trainId, passengerName, age, seatClass } = input;
    const train = trains.find((t) => t.id === trainId);
    if (!train) throw fail("Train not found", "TRAIN_NOT_FOUND");
    if (!passengerName.trim() || age <= 0) throw fail("Enter a valid name and age", "BAD_INPUT");
    if (train.availableSeats <= 0) throw fail(`No seats available in ${train.name}`, "NO_SEATS");

    // Same name and age is treated as the same passenger
    let passenger = passengers.find((p) => same(p.name, passengerName) && p.age === age);
    if (!passenger) {
      passenger = { id: String(passengers.length + 1), name: passengerName.trim(), age };
      passengers.push(passenger);
    }

    const booking = { pnr: newPNR(), trainId, passengerId: passenger.id, seatClass, status: "CONFIRMED" };
    bookings.push(booking);
    train.availableSeats -= 1;
    return toBooking(booking);
  },

  cancelTicket: ({ pnr }) => {
    const booking = findBooking(pnr);
    if (booking.status === "CANCELLED") throw fail("Ticket is already cancelled", "ALREADY_CANCELLED");
    booking.status = "CANCELLED";
    trains.find((t) => t.id === booking.trainId).availableSeats += 1;
    return toBooking(booking);
  },
};

// ---------- Server ----------
const app = express();
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
    customFormatErrorFn: (error) => ({
      message: error.message,
      code: error.originalError?.extensions?.code || error.extensions?.code,
      path: error.path,
    }),
  })
);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`GraphiQL running at http://localhost:${PORT}/graphql`));