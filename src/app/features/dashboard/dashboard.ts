import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

    chartData: ChartData<'doughnut'> = {
    labels: ['IT', 'HR', 'Sales'],
    datasets: [
      {
        data: [60, 25, 15],
        backgroundColor: ['#0d6efd', '#198754', '#ffc107']
      }
    ]
  };

}
