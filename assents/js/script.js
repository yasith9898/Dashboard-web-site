const toggler = document.querySelector(".toggler-btn");
toggler.addEventListener("click", function () {
  document.querySelector("#sidebar").classList.toggle("collapsed");
});

    // Optional JavaScript to dynamically change the chat header on contact click
    document.querySelectorAll('.contact-item').forEach(item => {
      item.addEventListener('click', function() {
          // Get the clicked customer's name and image
          var customerName = this.querySelector('h6').textContent;
          var customerImage = this.querySelector('img').src;

          // Update the chat header
          document.getElementById('chatHeaderName').textContent = customerName;
          document.getElementById('chatHeaderImage').src = customerImage;
      });
  });

  document.addEventListener('DOMContentLoaded', function() {
    new TempusDominus.TempusDominus(document.getElementById('calender'), {
        inline: true,
        display: {
            viewMode: 'days',
            theme: 'light' // Optional theme
        },
        date: moment().format('L') // Optional, set default date
    });
});
        // Line Chart Script
        document.addEventListener('DOMContentLoaded', function () {
          var ctx = document.getElementById('myLineChart').getContext('2d');
          var myLineChart = new Chart(ctx, {
              type: 'line',
              data: {
                  labels: ['January', 'February', 'March', 'April', 'May', 'June'],
                  datasets: [{
                      label: 'My Data',
                      data: [65, 59, 80, 81, 56, 55],
                      fill: false,
                      borderColor: 'rgb(75, 192, 192)',
                      tension: 0.1
                  }]
              },
              options: {
                  responsive: true,
                  scales: {
                      x: { beginAtZero: true },
                      y: { beginAtZero: true }
                  }
              }
          });
      });
            // Pie Chart Script
            document.addEventListener('DOMContentLoaded', function () {
              var ctx = document.getElementById('myPieChart').getContext('2d');
              var myPieChart = new Chart(ctx, {
                  type: 'pie', // Pie chart type
                  data: {
                      labels: ['Marketing', 'Development', 'Design', 'Support'], // Pie chart labels
                      datasets: [{
                          label: 'Project Distribution',
                          data: [30, 50, 10, 10], // Data for each segment of the pie chart
                          backgroundColor: [
                              'rgba(255, 99, 132, 0.6)', // Color for Marketing
                              'rgba(54, 162, 235, 0.6)', // Color for Development
                              'rgba(255, 206, 86, 0.6)', // Color for Design
                              'rgba(75, 192, 192, 0.6)'  // Color for Support
                          ],
                          borderColor: [
                              'rgba(255, 99, 132, 1)',
                              'rgba(54, 162, 235, 1)',
                              'rgba(255, 206, 86, 1)',
                              'rgba(75, 192, 192, 1)'
                          ],
                          borderWidth: 1
                      }]
                  },
                  options: {
                      responsive: true, // Makes the chart responsive
                      plugins: {
                          legend: {
                              position: 'top', // Position of the legend
                          },
                          tooltip: {
                              callbacks: {
                                  label: function(tooltipItem) {
                                      return tooltipItem.label + ': ' + tooltipItem.raw + '%';
                                  }
                              }
                          }
                      }
                  }
              });
          });
    