fetch("courses.json")
	.then(response => response.json())
	.then(data => {
		const table = document.getElementById("course-table");

		data.courses.forEach(course => {
			const row = document.createElement("tr");

			row.innerHTML = `
				<td>${course.year_level}</td>
				<td>${course.sem}</td>
				<td>${course.code}</td>
				<td>${course.description}</td>
				<td>${course.credit}</td>
			`;

			table.appendChild(row);
		});
	});

const searchBar = document.getElementById("searchBar");

searchBar.addEventListener("keyup", function () {
	const value = searchBar.value.toLowerCase();
	const rows = document.querySelectorAll("#course-table tr");

	rows.forEach(row => {
		const text = row.textContent.toLowerCase();
		row.style.display = text.includes(value) ? "" : "none";
	});
});