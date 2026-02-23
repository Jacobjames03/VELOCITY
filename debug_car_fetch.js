import axios from 'axios';

const fetchCar = async () => {
    const id = '698de978c631a82840984dc5';
    try {
        console.log(`Fetching car with ID: ${id}`);
        const response = await axios.get(`http://localhost:5000/api/cars/${id}`);
        console.log('Response status:', response.status);
        console.log('Car data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error fetching car:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', error.response.data);
        } else {
            console.error(error.message);
        }
    }
};

fetchCar();
