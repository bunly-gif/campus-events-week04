# Week 09 — Explain It

### 1. Why does Booking have an eventId column but Event has no bookingIds column? Where is the “many” side of a 1-N relation stored?

The foreign key is stored on the many side of a one-to-many relationship. Since one event can have many bookings, each Booking stores an `eventId` referencing its Event. The Event model uses `Booking[]` to represent the reverse relationship in Prisma.

### 2. booked repeats information we could compute with COUNT and SUM over bookings. Why keep it, and what must the code do so it never becomes wrong?

We keep `booked` so the application can quickly check how many seats are already reserved without calculating the total from all bookings every time. The code must update `booked` whenever a booking is created or deleted. These operations must be performed together in transactions to keep the values consistent.

### 3. What is the difference between prisma migrate dev and prisma generate? Which one changes the database?

`prisma migrate dev` creates and applies database migrations, so it changes the database structure. `prisma generate` generates the Prisma Client based on the schema, updating the client code but not changing the database.

### 4. A page lists 20 events with their bookings. One version runs 1 query, another runs 21. Name the problem and show how include fixes it.

This is the N+1 query problem, where the application makes one query to retrieve events and then one additional query for each event's bookings. Prisma's `include` can retrieve the related bookings together with the events:

```typescript
const events = await prisma.event.findMany({
  include: {
    bookings: true,
  },
});
```

### 5. Two students book the last seat at the same moment. Explain step by step why the read-check-update version can sell two seats and why the conditional updateMany cannot.

With read-check-update, both requests can read the same available seat before either updates the database. Both may pass the JavaScript check and sell the same last seat. With conditional `updateMany`, the database checks the available capacity as part of the update itself, so only one request can successfully update the event.