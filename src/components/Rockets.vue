<template>
  <div class="page-container">
    <div class="page-header">
      <h1>🚀 SpaceX Rockets</h1>
      <p>Discover SpaceX's fleet of revolutionary rockets with interactive charts</p>
    </div>
    
    <!-- Chart Navigation -->
    <div class="chart-navigation">
      <button 
        v-for="(chart, key) in chartTypes" 
        :key="key"
        @click="activeChart = key"
        :class="['chart-btn', { active: activeChart === key }]"
      >
        {{ chart.icon }} {{ chart.name }}
      </button>
    </div>
    
    <!-- Charts Container -->
    <div class="charts-container">
      <!-- Payload Capacity Comparison -->
      <div v-if="activeChart === 'payload'" class="chart-wrapper">
        <h3>🚀 Payload Capacity Comparison (LEO)</h3>
        <div ref="payloadChart" class="chart"></div>
      </div>
      
      <!-- Engine Power Comparison -->
      <div v-if="activeChart === 'engines'" class="chart-wrapper">
        <h3>🔥 Engine Thrust Comparison</h3>
        <div ref="engineChart" class="chart"></div>
      </div>
      
      <!-- Efficiency Scatter Plot -->
      <div v-if="activeChart === 'efficiency'" class="chart-wrapper">
        <h3>⚡ Engine Efficiency (ISP) Analysis</h3>
        <div ref="efficiencyChart" class="chart"></div>
      </div>
      
      <!-- Fuel Capacity -->
      <div v-if="activeChart === 'fuel'" class="chart-wrapper">
        <h3>⛽ Fuel Capacity Distribution</h3>
        <div ref="fuelChart" class="chart"></div>
      </div>
      
      <!-- Multi-destination Payload -->
      <div v-if="activeChart === 'destinations'" class="chart-wrapper">
        <h3>🌍 Payload Capacity by Destination</h3>
        <div ref="destinationChart" class="chart"></div>
      </div>
    </div>
    
    <div class="loading" v-if="loading">
      <div class="spinner"></div>
      <p>Loading rockets data...</p>
    </div>
    
    <div class="error" v-if="error">
      <p>❌ Error loading data: {{ error }}</p>
      <button @click="fetchData" class="retry-btn">Try Again</button>
    </div>
  </div>
</template>

<script>
import * as d3 from 'd3'

export default {
  name: 'Rockets',
  data() {
    return {
      rockets: [],
      loading: true,
      error: null,
      activeChart: 'payload',
      chartTypes: {
        payload: { name: 'Payload Capacity', icon: '🚀' },
        engines: { name: 'Engine Power', icon: '🔥' },
        efficiency: { name: 'Efficiency', icon: '⚡' },
        fuel: { name: 'Fuel Capacity', icon: '⛽' },
        destinations: { name: 'Destinations', icon: '🌍' }
      }
    }
  },
  async mounted() {
    await this.fetchData()
  },
  watch: {
    activeChart() {
      this.$nextTick(() => {
        this.renderChart()
      })
    },
    rockets() {
      this.$nextTick(() => {
        this.renderChart()
      })
    }
  },
  methods: {
    async fetchData() {
      try {
        this.loading = true
        this.error = null
        
        // Simulando tu servicio personalizado
        this.rockets = [
          {
            "id": "5e9d0d95eda69955f709d1eb",
            "name": "Falcon 1",
            "first_stage": {
              "thrust_sea_level": {"kN": 420, "lbf": 94000},
              "thrust_vacuum": {"kN": 480, "lbf": 110000},
              "reusable": false,
              "engines": 1,
              "fuel_amount_tons": 44.3,
              "burn_time_sec": 169
            },
            "payload_weights": [
              {"id": "leo", "name": "Low Earth Orbit", "kg": 450, "lb": 992}
            ],
            "second_stage": {
              "thrust": {"kN": 31, "lbf": 7000},
              "reusable": false,
              "engines": 1,
              "fuel_amount_tons": 3.38,
              "burn_time_sec": 378
            },
            "engines": {
              "isp": {"sea_level": 267, "vacuum": 304}
            }
          },
          {
            "id": "5e9d0d95eda69973a809d1ec",
            "name": "Falcon 9",
            "first_stage": {
              "thrust_sea_level": {"kN": 7607, "lbf": 1710000},
              "thrust_vacuum": {"kN": 8227, "lbf": 1849500},
              "reusable": true,
              "engines": 9,
              "fuel_amount_tons": 385.0,
              "burn_time_sec": 162
            },
            "payload_weights": [
              {"id": "leo", "name": "Low Earth Orbit", "kg": 22800, "lb": 50265},
              {"id": "gto", "name": "Geosynchronous Transfer Orbit", "kg": 8300, "lb": 18300},
              {"id": "mars", "name": "Mars Orbit", "kg": 4020, "lb": 8860}
            ],
            "second_stage": {
              "thrust": {"kN": 934, "lbf": 210000},
              "reusable": false,
              "engines": 1,
              "fuel_amount_tons": 90.0,
              "burn_time_sec": 397
            },
            "engines": {
              "isp": {"sea_level": 288, "vacuum": 312}
            }
          },
          {
            "id": "5e9d0d95eda69974db09d1ed",
            "name": "Falcon Heavy",
            "first_stage": {
              "thrust_sea_level": {"kN": 22819, "lbf": 5130000},
              "thrust_vacuum": {"kN": 24681, "lbf": 5548500},
              "reusable": true,
              "engines": 27,
              "fuel_amount_tons": 1155.0,
              "burn_time_sec": 162
            },
            "payload_weights": [
              {"id": "leo", "name": "Low Earth Orbit", "kg": 63800, "lb": 140660},
              {"id": "gto", "name": "Geosynchronous Transfer Orbit", "kg": 26700, "lb": 58860},
              {"id": "mars", "name": "Mars Orbit", "kg": 16800, "lb": 37040},
              {"id": "pluto", "name": "Pluto Orbit", "kg": 3500, "lb": 7720}
            ],
            "second_stage": {
              "thrust": {"kN": 934, "lbf": 210000},
              "reusable": false,
              "engines": 1,
              "fuel_amount_tons": 90.0,
              "burn_time_sec": 397
            },
            "engines": {
              "isp": {"sea_level": 288, "vacuum": 312}
            }
          },
          {
            "id": "5e9d0d96eda699382d09d1ee",
            "name": "Starship",
            "first_stage": {
              "thrust_sea_level": {"kN": 128000, "lbf": 28775544},
              "thrust_vacuum": {"kN": 138000, "lbf": 31023634},
              "reusable": true,
              "engines": 37,
              "fuel_amount_tons": 3300.0,
              "burn_time_sec": null
            },
            "payload_weights": [
              {"id": "leo", "name": "Low Earth Orbit", "kg": 150000, "lb": 330000},
              {"id": "mars", "name": "Mars Orbit", "kg": 100000, "lb": 220000},
              {"id": "moon", "name": "Moon Orbit", "kg": 100000, "lb": 220000}
            ],
            "second_stage": {
              "thrust": {"kN": 1957, "lbf": 440000},
              "reusable": true,
              "engines": 6,
              "fuel_amount_tons": 1200.0,
              "burn_time_sec": null
            },
            "engines": {
              "isp": {"sea_level": 330, "vacuum": 380}
            }
          }
        ]
        
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    
    renderChart() {
      switch (this.activeChart) {
        case 'payload':
          this.renderPayloadChart()
          break
        case 'engines':
          this.renderEngineChart()
          break
        case 'efficiency':
          this.renderEfficiencyChart()
          break
        case 'fuel':
          this.renderFuelChart()
          break
        case 'destinations':
          this.renderDestinationChart()
          break
      }
    },
    
    renderPayloadChart() {
      const container = this.$refs.payloadChart
      if (!container) return
      
      // Clear previous chart
      d3.select(container).selectAll("*").remove()
      
      const margin = { top: 20, right: 30, bottom: 80, left: 80 }
      const width = 800 - margin.left - margin.right
      const height = 400 - margin.bottom - margin.top
      
      const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
      
      const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`)
      
      // Data preparation
      const data = this.rockets.map(rocket => {
        const leoPayload = rocket.payload_weights.find(p => p.id === 'leo')
        return {
          name: rocket.name,
          payload: leoPayload ? leoPayload.kg : 0,
          color: this.getRocketColor(rocket.name)
        }
      })
      
      // Scales
      const xScale = d3.scaleBand()
        .domain(data.map(d => d.name))
        .range([0, width])
        .padding(0.2)
      
      const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.payload)])
        .nice()
        .range([height, 0])
      
      // Bars
      g.selectAll(".bar")
        .data(data)
        .enter().append("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(d.name))
        .attr("width", xScale.bandwidth())
        .attr("y", height)
        .attr("height", 0)
        .attr("fill", d => d.color)
        .attr("rx", 4)
        .transition()
        .duration(1000)
        .attr("y", d => yScale(d.payload))
        .attr("height", d => height - yScale(d.payload))
      
      // Add value labels on bars
      g.selectAll(".bar-label")
        .data(data)
        .enter().append("text")
        .attr("class", "bar-label")
        .attr("x", d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr("y", d => yScale(d.payload) - 5)
        .attr("text-anchor", "middle")
        .style("font-size", "12px")
        .style("fill", "var(--text-primary)")
        .style("font-weight", "bold")
        .text(d => `${d.payload.toLocaleString()} kg`)
      
      // Axes
      g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(xScale))
        .selectAll("text")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
      
      g.append("g")
        .call(d3.axisLeft(yScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      // Axis labels
      g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .text("Payload Capacity (kg)")
    },
    
    renderEngineChart() {
      const container = this.$refs.engineChart
      if (!container) return
      
      d3.select(container).selectAll("*").remove()
      
      const margin = { top: 20, right: 100, bottom: 80, left: 80 }
      const width = 800 - margin.left - margin.right
      const height = 400 - margin.bottom - margin.top
      
      const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
      
      const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`)
      
      // Data preparation
      const data = this.rockets.map(rocket => ({
        name: rocket.name,
        seaLevel: rocket.first_stage.thrust_sea_level.kN,
        vacuum: rocket.first_stage.thrust_vacuum.kN,
        color: this.getRocketColor(rocket.name)
      }))
      
      const xScale = d3.scaleBand()
        .domain(data.map(d => d.name))
        .range([0, width])
        .padding(0.2)
      
      const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => Math.max(d.seaLevel, d.vacuum))])
        .nice()
        .range([height, 0])
      
      // Sea level bars
      g.selectAll(".bar-sea")
        .data(data)
        .enter().append("rect")
        .attr("class", "bar-sea")
        .attr("x", d => xScale(d.name))
        .attr("width", xScale.bandwidth() / 2)
        .attr("y", height)
        .attr("height", 0)
        .attr("fill", d => d.color)
        .attr("opacity", 0.7)
        .transition()
        .duration(1000)
        .attr("y", d => yScale(d.seaLevel))
        .attr("height", d => height - yScale(d.seaLevel))
      
      // Vacuum bars
      g.selectAll(".bar-vacuum")
        .data(data)
        .enter().append("rect")
        .attr("class", "bar-vacuum")
        .attr("x", d => xScale(d.name) + xScale.bandwidth() / 2)
        .attr("width", xScale.bandwidth() / 2)
        .attr("y", height)
        .attr("height", 0)
        .attr("fill", d => d.color)
        .transition()
        .duration(1000)
        .attr("y", d => yScale(d.vacuum))
        .attr("height", d => height - yScale(d.vacuum))
      
      // Axes
      g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(xScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      g.append("g")
        .call(d3.axisLeft(yScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      // Legend
      const legend = g.append("g")
        .attr("transform", `translate(${width + 20}, 20)`)
      
      legend.append("rect")
        .attr("width", 15)
        .attr("height", 15)
        .attr("fill", "#4da6ff")
        .attr("opacity", 0.7)
      
      legend.append("text")
        .attr("x", 20)
        .attr("y", 12)
        .style("fill", "var(--text-primary)")
        .text("Sea Level")
      
      legend.append("rect")
        .attr("y", 25)
        .attr("width", 15)
        .attr("height", 15)
        .attr("fill", "#4da6ff")
      
      legend.append("text")
        .attr("x", 20)
        .attr("y", 37)
        .style("fill", "var(--text-primary)")
        .text("Vacuum")
      
      // Y-axis label
      g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .text("Thrust (kN)")
    },
    
    renderEfficiencyChart() {
      const container = this.$refs.efficiencyChart
      if (!container) return
      
      d3.select(container).selectAll("*").remove()
      
      const margin = { top: 20, right: 30, bottom: 80, left: 80 }
      const width = 800 - margin.left - margin.right
      const height = 400 - margin.bottom - margin.top
      
      const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
      
      const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`)
      
      // Data preparation
      const data = this.rockets.map(rocket => ({
        name: rocket.name,
        seaLevelISP: rocket.engines.isp.sea_level,
        vacuumISP: rocket.engines.isp.vacuum,
        engines: rocket.first_stage.engines,
        color: this.getRocketColor(rocket.name)
      }))
      
      const xScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.seaLevelISP))
        .nice()
        .range([0, width])
      
      const yScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.vacuumISP))
        .nice()
        .range([height, 0])
      
      const radiusScale = d3.scaleSqrt()
        .domain(d3.extent(data, d => d.engines))
        .range([8, 30])
      
      // Circles
      g.selectAll(".dot")
        .data(data)
        .enter().append("circle")
        .attr("class", "dot")
        .attr("cx", d => xScale(d.seaLevelISP))
        .attr("cy", d => yScale(d.vacuumISP))
        .attr("r", 0)
        .attr("fill", d => d.color)
        .attr("opacity", 0.7)
        .attr("stroke", d => d.color)
        .attr("stroke-width", 2)
        .transition()
        .duration(1000)
        .attr("r", d => radiusScale(d.engines))
      
      // Labels
      g.selectAll(".dot-label")
        .data(data)
        .enter().append("text")
        .attr("class", "dot-label")
        .attr("x", d => xScale(d.seaLevelISP))
        .attr("y", d => yScale(d.vacuumISP) - radiusScale(d.engines) - 5)
        .attr("text-anchor", "middle")
        .style("font-size", "12px")
        .style("fill", "var(--text-primary)")
        .style("font-weight", "bold")
        .text(d => d.name)
      
      // Axes
      g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(xScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      g.append("g")
        .call(d3.axisLeft(yScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      // Axis labels
      g.append("text")
        .attr("x", width / 2)
        .attr("y", height + margin.bottom - 10)
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .text("Sea Level ISP (seconds)")
      
      g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .text("Vacuum ISP (seconds)")
    },
    
    renderFuelChart() {
      const container = this.$refs.fuelChart
      if (!container) return
      
      d3.select(container).selectAll("*").remove()
      
      const width = 800
      const height = 400
      const radius = Math.min(width, height) / 2 - 40
      
      const svg = d3.select(container)
        .append("svg")
        .attr("width", width)
        .attr("height", height)
      
      const g = svg.append("g")
        .attr("transform", `translate(${width / 2},${height / 2})`)
      
      // Data preparation
      const data = this.rockets.map(rocket => ({
        name: rocket.name,
        totalFuel: rocket.first_stage.fuel_amount_tons + rocket.second_stage.fuel_amount_tons,
        color: this.getRocketColor(rocket.name)
      }))
      
      const pie = d3.pie()
        .value(d => d.totalFuel)
        .sort(null)
      
      const arc = d3.arc()
        .innerRadius(0)
        .outerRadius(radius)
      
      const labelArc = d3.arc()
        .innerRadius(radius * 0.8)
        .outerRadius(radius * 0.8)
      
      // Pie slices
      const arcs = g.selectAll(".arc")
        .data(pie(data))
        .enter().append("g")
        .attr("class", "arc")
      
      arcs.append("path")
        .attr("d", arc)
        .attr("fill", d => d.data.color)
        .attr("opacity", 0)
        .transition()
        .duration(1000)
        .attr("opacity", 0.8)
        .attrTween("d", function(d) {
          const i = d3.interpolate({ startAngle: 0, endAngle: 0 }, d)
          return function(t) { return arc(i(t)) }
        })
      
      // Labels
      arcs.append("text")
        .attr("transform", d => `translate(${labelArc.centroid(d)})`)
        .attr("dy", "0.35em")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .style("font-weight", "bold")
        .text(d => `${d.data.name}: ${d.data.totalFuel.toFixed(1)}t`)
    },
    
    renderDestinationChart() {
      const container = this.$refs.destinationChart
      if (!container) return
      
      d3.select(container).selectAll("*").remove()
      
      const margin = { top: 20, right: 200, bottom: 80, left: 100 }
      const width = 900 - margin.left - margin.right
      const height = 500 - margin.bottom - margin.top
      
      const svg = d3.select(container)
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
      
      const g = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`)
      
      // Data preparation
      const destinations = ['leo', 'gto', 'mars', 'moon', 'pluto']
      const destNames = {
        leo: 'Low Earth Orbit',
        gto: 'GTO',
        mars: 'Mars',
        moon: 'Moon',
        pluto: 'Pluto'
      }
      
      const data = []
      this.rockets.forEach(rocket => {
        destinations.forEach(dest => {
          const payload = rocket.payload_weights.find(p => p.id === dest)
          if (payload) {
            data.push({
              rocket: rocket.name,
              destination: destNames[dest],
              payload: payload.kg,
              color: this.getRocketColor(rocket.name)
            })
          }
        })
      })
      
      const xScale = d3.scaleBand()
        .domain([...new Set(data.map(d => d.destination))])
        .range([0, width])
        .padding(0.1)
      
      const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.payload)])
        .nice()
        .range([height, 0])
      
      const rocketScale = d3.scaleBand()
        .domain([...new Set(data.map(d => d.rocket))])
        .range([0, xScale.bandwidth()])
        .padding(0.05)
      
      // Grouped bars
      data.forEach(d => {
        g.append("rect")
          .attr("x", xScale(d.destination) + rocketScale(d.rocket))
          .attr("width", rocketScale.bandwidth())
          .attr("y", height)
          .attr("height", 0)
          .attr("fill", d.color)
          .attr("opacity", 0.8)
          .transition()
          .duration(1000)
          .attr("y", yScale(d.payload))
          .attr("height", height - yScale(d.payload))
      })
      
      // Axes
      g.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(xScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      g.append("g")
        .call(d3.axisLeft(yScale))
        .selectAll("text")
        .style("fill", "var(--text-primary)")
      
      // Legend
      const rockets = [...new Set(data.map(d => d.rocket))]
      const legend = g.append("g")
        .attr("transform", `translate(${width + 20}, 20)`)
      
      rockets.forEach((rocket, i) => {
        legend.append("rect")
          .attr("y", i * 25)
          .attr("width", 15)
          .attr("height", 15)
          .attr("fill", this.getRocketColor(rocket))
        
        legend.append("text")
          .attr("x", 20)
          .attr("y", i * 25 + 12)
          .style("fill", "var(--text-primary)")
          .text(rocket)
      })
      
      // Y-axis label
      g.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - margin.left)
        .attr("x", 0 - (height / 2))
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("fill", "var(--text-primary)")
        .text("Payload Capacity (kg)")
    },
    
    getRocketColor(rocketName) {
      const colors = {
        'Falcon 1': '#ff6b6b',
        'Falcon 9': '#4ecdc4',
        'Falcon Heavy': '#45b7d1',
        'Starship': '#96ceb4'
      }
      return colors[rocketName] || '#888888'
    }
  }
}
</script>

<style scoped>
.page-container {
  min-height: 80vh;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--accent-color);
}

.chart-navigation {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.chart-btn {
  padding: 0.8rem 1.5rem;
  border: 2px solid var(--border-color);
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.chart-btn:hover {
  border-color: var(--accent-color);
  background-color: var(--hover-color);
  transform: translateY(-2px);
}

.chart-btn.active {
  border-color: var(--accent-color);
  background-color: var(--accent-color);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(77, 166, 255, 0.3);
}

.charts-container {
  min-height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.chart-wrapper {
  width: 100%;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.5s ease-in;
}

.chart-wrapper h3 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: var(--accent-color);
  font-size: 1.5rem;
}

.chart {
  width: 100%;
  overflow-x: auto;
  display: flex;
  justify-content: center;
}

.chart svg {
  max-width: 100%;
  height: auto;
}

.loading, .error {
  text-align: center;
  padding: 3rem;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid var(--border-color);
  border-top: 4px solid var(--accent-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes fadeIn {
  from { 
    opacity: 0; 
    transform: translateY(20px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

.retry-btn {
  background-color: var(--accent-color);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  background-color: #0052a3;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 102, 204, 0.3);
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .chart-wrapper {
    padding: 1rem;
  }
  
  .chart svg {
    width: 100%;
    height: auto;
  }
}

@media (max-width: 768px) {
  .chart-navigation {
    flex-direction: column;
    align-items: center;
  }
  
  .chart-btn {
    width: 200px;
    text-align: center;
  }
  
  .chart-wrapper {
    padding: 0.5rem;
  }
  
  .chart-wrapper h3 {
    font-size: 1.2rem;
  }
}

@media (max-width: 480px) {
  .page-header h1 {
    font-size: 2rem;
  }
  
  .chart-btn {
    font-size: 0.9rem;
    padding: 0.6rem 1rem;
  }
}

/* Tooltip styles for D3 charts */
.tooltip {
  position: absolute;
  padding: 8px 12px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  color: var(--text-primary);
  font-size: 12px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}

/* Chart elements styling */
.bar:hover {
  opacity: 0.8;
  cursor: pointer;
}

.dot:hover {
  stroke-width: 3;
  cursor: pointer;
}

.arc path:hover {
  opacity: 1;
  cursor: pointer;
}

/* Axis styling */
.chart svg .domain,
.chart svg .tick line {
  stroke: var(--border-color);
}

.chart svg .tick text {
  fill: var(--text-secondary);
  font-size: 12px;
}

/* Grid lines for better readability */
.grid line {
  stroke: var(--border-color);
  stroke-opacity: 0.3;
  shape-rendering: crispEdges;
}

.grid path {
  stroke-width: 0;
}

/* Animation for chart transitions */
.chart-element {
  transition: all 0.3s ease;
}

/* Custom scrollbar for chart container */
.chart::-webkit-scrollbar {
  height: 8px;
}

.chart::-webkit-scrollbar-track {
  background: var(--bg-primary);
  border-radius: 4px;
}

.chart::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: 4px;
}

.chart::-webkit-scrollbar-thumb:hover {
  background: var(--accent-color);
}
</style>