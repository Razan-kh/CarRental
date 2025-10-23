const API_URL = 'http://localhost:5107/api/auth'; 

export async function register(data) {
  try {
    const res = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    
    return { status: res.status, data: result }; 
  } catch (err) {
    console.error(err);
    return { message: err.message };
  }
}

export async function login(data) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (err) {
    return { message: err.message };
  }
}
