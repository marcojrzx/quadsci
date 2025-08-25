<template>
  <div class="page-container">
    <div class="page-header">
      <h1>🛰️ Starlink Satellites</h1>
      <p>Explore SpaceX's constellation of internet satellites</p>
    </div>
    
    <div class="stats-grid">
      <div class="stat-card">
        <h3>Total Satellites</h3>
        <p class="stat-number">{{ satellites.length }}</p>
      </div>
      <div class="stat-card">
        <h3>Active</h3>
        <p class="stat-number">{{ activeSatellites }}</p>
      </div>
      <div class="stat-card">
        <h3>Inactive</h3>
        <p class="stat-number">{{ inactiveSatellites }}</p>
      </div>
    </div>

    <div class="loading" v-if="loading">
      <div class="spinner"></div>
      <p>Loading Starlink data...</p>
    </div>
    
    <div class="error" v-if="error">
      <p>❌ Error loading data: {{ error }}</p>
      <button @click="fetchData" class="retry-btn">Try Again</button>
    </div>
    
    <div class="satellites-grid" v-if="!loading && !error">
      <div 
        v-for="satellite in paginatedSatellites" 
        :key="satellite.id"
        class="satellite-card"
      >
        <div class="satellite-header">
          <h3>{{ satellite.spaceTrack?.OBJECT_NAME || 'Unknown' }}</h3>
          <span class="status" :class="{ 'active': satellite.spaceTrack?.DECAYED === false }">
            {{ satellite.spaceTrack?.DECAYED === false ? 'Active' : 'Inactive' }}
          </span>
        </div>
        <div class="satellite-info">
          <p><strong>Launch:</strong> {{ formatDate(satellite.spaceTrack?.LAUNCH_DATE) }}</p>
          <p><strong>Longitude:</strong> {{ satellite.longitude || 'N/A' }}°</p>
          <p><strong>Latitude:</strong> {{ satellite.latitude || 'N/A' }}°</p>
          <p><strong>Version:</strong> {{ satellite.version || 'N/A' }}</p>
        </div>
      </div>
    </div>
    
    <div class="pagination" v-if="satellites.length > itemsPerPage">
      <button 
        @click="previousPage" 
        :disabled="currentPage === 1"
        class="page-btn"
      >
        Previous
      </button>
      <span class="page-info">
        Page {{ currentPage }} of {{ totalPages }}
      </span>
      <button 
        @click="nextPage" 
        :disabled="currentPage === totalPages"
        class="page-btn"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'Starlink',
  data() {
    return {
      satellites: [],
      loading: true,
      error: null,
      currentPage: 1,
      itemsPerPage: 12
    }
  },
  computed: {
    activeSatellites() {
      return this.satellites.filter(sat => sat.spaceTrack?.DECAYED === false).length
    },
    inactiveSatellites() {
      return this.satellites.filter(sat => sat.spaceTrack?.DECAYED !== false).length
    },
    totalPages() {
      return Math.ceil(this.satellites.length / this.itemsPerPage)
    },
    paginatedSatellites() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.satellites.slice(start, end)
    }
  },
  async mounted() {
    await this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        this.loading = true
        this.error = null
        const response = await axios.get('https://api.spacexdata.com/v4/starlink')
        this.satellites = response.data.slice(0, 100) // Limitar para mejor rendimiento
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString) {
      if (!dateString) return 'N/A'
      return new Date(dateString).toLocaleDateString()
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    },
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background-color: var(--bg-secondary);
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  border: 1px solid var(--border-color);
}

.stat-number {
  font-size: 2rem;
  font-weight: bold;
  color: var(--accent-color);
  margin-top: 0.5rem;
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

.retry-btn {
  background-color: var(--accent-color);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 1rem;
  font-size: 1rem;
}

.satellites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.satellite-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.satellite-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.satellite-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.satellite-header h3 {
  color: var(--text-primary);
  font-size: 1.1rem;
}

.status {
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
  background-color: #dc3545;
  color: white;
}

.status.active {
  background-color: #28a745;
}

.satellite-info p {
  margin: 0.5rem 0;
  color: var(--text-secondary);
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.page-btn {
  background-color: var(--accent-color);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
}

.page-btn:disabled {
  background-color: var(--border-color);
  cursor: not-allowed;
}

.page-info {
  color: var(--text-secondary);
  font-weight: 500;
}
</style>
