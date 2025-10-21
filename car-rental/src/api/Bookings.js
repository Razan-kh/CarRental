const [myBookings, setMyBookings] = useState([]);
const { token, user } = useContext(AuthContext);
const API_URL = "http://localhost:5107/api";

useEffect(() => {
  fetchReservations();
}, []);

const fetchReservations = async () => {
  if (!user) return; 
  const res = await fetch(`${API_URL}/Reservations/my-reservations/${user.id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  setMyBookings(data);
};


const cancelBooking = async (bookingId) => {
  await fetch(`${API_URL}/Reservations/cancel/${bookingId}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  fetchReservations(); // refresh
};
