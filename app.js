// all table
let month_time = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// all querySelector("")
const $day = document.querySelector("#day");
const $month = document.querySelector("#month");
const $year = document.querySelector("#year");
const $day_output = document.querySelector("#day-number");
const $month_ouput = document.querySelector("#month-number");
const $year_output = document.querySelector("#year-number");
const $submit = document.querySelector("#submit-btn");
// all function
function day_claculator() {
	let result = $day.value;
	let date = new Date();
	let année = date.getFullYear();

	if (année % 4 === 0) {
		month_time[1]--;
	}

	let month = month_time[date.getUTCMonth()];

	result = month - result;

	return result;
}
function month_claculator() {
	let date = new Date();
	let month = date.getUTCMonth();
	month++;
	let result = parseInt($month.value) - month;

	for (let i = 0; i < 14; i++) {
		if (result + i == 12) {
			result = i;
			break;
		}
	}

	return result;
}
function year_claculator() {
	let result = $year.value;
	let date = new Date();
	let année = date.getFullYear();
	let month = date.getUTCMonth() + 1;
	let day = date.getUTCDate();

	result = année - result;

	if (month < $month.value) {
		result--;
	} else if (month === $month.value) {
		if (day < $day.value) {
			result--;
		}
	}
	return result;
}
// all evnt listener
$submit.addEventListener("click", (e) => {
	e.preventDefault();

	let day = day_claculator();
	let month = month_claculator();
	let year = year_claculator();

	$day_output.textContent = day;
	$month_ouput.textContent = month;
	$year_output.textContent = year;

	e.preventDefault();
});
