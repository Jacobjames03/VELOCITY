import axios from 'axios';

async function checkCar() {
    try {
        console.log('Fetching car details...');
        const response = await axios.get('http://localhost:5000/api/cars/698deb273dda22d1f40f5dcf');
        console.log('Car Data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error fetching car:', error.message);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
        }
    }
}

checkCar();
