import axios from 'axios';

const check = async () => {
    try {
        const res = await axios.get('http://localhost:5000/api/cars');
        const car = res.data[0];
        console.log('Car ID:', car._id);
        console.log('Seller Base:', car.seller);

        const res2 = await axios.get(`http://localhost:5000/api/cars/${car._id}`);
        console.log('Car Details Seller:', res2.data.seller);
    } catch (e) {
        console.error(e.message);
    }
};

check();
