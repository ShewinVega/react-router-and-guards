import axios from 'axios';

const baseUrl = `https://rickandmortyapi.com/api`;

const characterUrl = `${baseUrl}/character`;


export const getMorty = async () => {
    try {
        const response = await axios.get(`${characterUrl}/2`);
        const data = response.data;
        return data;
    } catch (error) {
        return console.log(error);
    }
}