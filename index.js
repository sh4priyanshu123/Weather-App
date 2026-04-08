/** const url = 'https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=Seattle';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'fce06bec29msh1029d84a5ce4849p176a60jsn40342e31be32',
		'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
} */

// This project is not working because only is the issue is that the APIs used below are predefined or copied it from the rapid webside and to make these api work, we need the subscription of these, all the other code is correct.
function getData() 
{
    const city = search.value;
    const options = {
	    method: 'GET',
	    headers: {
		    'x-rapidapi-key': 'fce06bec29msh1029d84a5ce4849p176a60jsn40342e31be32',
		    'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
	    }
    };

    fetch('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city='+city , options)
        .then(response => response.json())
        .then(res => {
            console.log(res);
            temp.innerHTML = res.temp;
            ws.innerHTML = res.wind_speed;
            hmdty.innerHTML = res.humidity;
        })
        .catch(err => console.error(err))

/** try {
	const response = await fetch('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=', options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
} */
} 