const API_URL = "http://localhost:5107/api";

const handleSave = async () => {
try {
    const res = await fetch(`${API_URL}/users/me`, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(profile)
    });
    const data = await res.json();
    alert(data.message);
} catch (err) {
    console.error("Failed to update profile:", err);
}
};
export default handleSave;