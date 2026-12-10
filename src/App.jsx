import './App.css'
import CinemaSeatBooking from './components/Cinema_Seat_Booking'

function App() {
  return (
    <>
      <div>
        <CinemaSeatBooking
          layout={{
            rows: 8,
            seatsPerRow: 12,
            aislePosition: 5,
          }}

          seatTypes={{
            regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
            premium: { name: "Premium", price: 250, rows: [3, 4, 5] },
            VIP: { name: "VIP", price: 350, rows: [6, 7] }
          }}

          bookedSeats={["C2", "C4", "B1", "B4", "B8"]}

          onBookingComplete={(Booking) => console.log(Booking)}

        />
      </div>
    </>
  )
}

export default App
