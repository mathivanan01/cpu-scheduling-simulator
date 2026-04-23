# CPU Scheduling Simulator

A comprehensive web-based CPU scheduling algorithm simulator that demonstrates different process scheduling techniques used in operating systems.

## Features

- **5 Scheduling Algorithms**:
  - FCFS (First Come First Served)
  - SJF (Shortest Job First)
  - SRTF (Shortest Remaining Time First)
  - Round Robin
  - Priority Scheduling

- **Interactive Interface**:
  - Dynamic process addition/removal
  - Real-time parameter adjustment
  - Visual Gantt chart timeline
  - Performance metrics calculation

- **Metrics Display**:
  - Waiting Time (WT)
  - Turnaround Time (TAT)
  - Average calculations
  - Timeline visualization

## How to Use

1. **Add Processes**: Click "➕ Add Process" to add new processes
2. **Set Parameters**: Enter arrival time, burst time, and priority for each process
3. **Choose Algorithm**: Select from the dropdown menu
4. **Configure Quantum**: Set time quantum for Round Robin algorithm
5. **Run Simulation**: Click "Run" to execute the selected algorithm
6. **View Results**: Analyze the Gantt chart and performance metrics

## Algorithms Explained

### FCFS (First Come First Served)
- Processes are executed in order of arrival
- Non-preemptive scheduling
- Simple but can lead to long waiting times

### SJF (Shortest Job First)
- Executes the process with shortest burst time next
- Non-preemptive scheduling
- Minimizes average waiting time

### SRTF (Shortest Remaining Time First)
- Preemptive version of SJF
- Switches to process with shortest remaining time
- Better average waiting time but higher overhead

### Round Robin
- Time-sharing with fixed quantum
- Each process gets equal CPU time
- Preemptive with fair scheduling

### Priority Scheduling
- Processes scheduled based on priority values
- Lower numbers indicate higher priority
- Non-preemptive implementation

## Technical Details

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Architecture**: Modular file structure
- **Visualization**: Dynamic Gantt chart generation
- **Calculations**: Real-time metric computation

## File Structure

```
cpu-scheduling-simulator/
├── index.html          # Main application interface
├── style.css           # Styling and visual design
├── script.js           # Core scheduling algorithms
├── README.md           # Project documentation
└── .gitignore          # Git ignore file
```

## Getting Started

1. Clone or download the repository
2. Open `index.html` in a web browser
3. Start adding processes and running simulations

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Educational Purpose

This simulator is designed for:
- Operating systems education
- Algorithm visualization
- Performance analysis
- Learning CPU scheduling concepts

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the simulator.

## License

This project is open source and available under the MIT License.
