import express from 'express'
import { pgClient } from './config';
import { setUp } from './db/setup';
import { signin, signup } from './components/user';
import { authMW } from './middleware';
import { addTravel, deleteTravel, getTravel, updateTravel } from './components/travel';

const app = express();
app.use(express.json());

async function main() {
    await pgClient.connect();
}

main()
    .then(() => {
        console.log("Connected to PostGreSQL!");
    })
    .catch((e) => {
        console.log(e);
    })

app.use('/setup', setUp);

app.post('/signup', signup);

app.post('/signin', signin);

app.post('/addTravelPlan', authMW, addTravel);

app.get('/getTravelPlan', authMW, getTravel);

app.put('/updateTravelPlan/:travel_plan_id', authMW, updateTravel);

app.delete('/deleteTravelPlan/:travel_plan_id', authMW, deleteTravel);

app.listen(3000, () => {
    console.log("server is listening on PORT: 3000");
})