<template>
  <div class="page-container">
    <div class="page-header">
      <h1>🚀 SpaceX Launches</h1>
      <p>Explore SpaceX's mission history and upcoming launches</p>
    </div>
    
    <div class="filters">
      <select v-model="selectedFilter" @change="applyFilter" class="filter-select">
        <option value="all">All Launches</option>
        <option value="success">Successful</option>
        <option value="failure">Failed</option>
        <option value="upcoming">Upcoming</option>
      </select>
      
      <input 
        v-model="searchTerm" 
        @input="applyFilter"
        placeholder="Search launches..."
        class="search-input"
      >
    </div>

    <div class="loading" v-if="loading">
      <div class="spinner"></div>
      <p>Loading launches data...</p>
    </div>
    
    <div class="error" v-if="error">
      <p>❌ Error loading data: {{ error }}</p>
      <button @click="fetchData" class="retry-btn">Try Again</button>
    </div>
    
    <div class="launches-grid" v-if="!loading && !error">
      <div 
        v-for="launch in paginatedLaunches" 
        :key="launch.id"
        class="launch-card"
        :class="{ 'upcoming': !launch.success && new Date(launch.date_utc) > new Date() }"
      >
        <div class="launch-image" v-if="launch.links?.patch?.small">
          <img :src="launch.links.patch.small" :alt="launch.name" />
        </div>
        
        <div class="launch-content">
          <div class="launch-header">
            <h3>{{ launch.name }}</h3>
            <span class="status" :class="getStatusClass(launch)">
              {{ getStatus(launch) }}
            </span>
          </div>
          
          <div class="launch-info">
            <p><strong>Date:</strong> {{ formatDate(launch.date_utc) }}</p>
            <p><strong>Rocket:</strong> {{ launch.rocket?.name || 'Unknown' }}</p>
            <p><strong>Flight Number:</strong> #{{ launch.flight_number }}</p>
            <p v-if="launch.details" class="details">{{ truncateText(launch.details, 100) }}</p>
          </div>
          
          <div class="launch-actions" v-if="launch.links?.webcast">
            <a :href="launch.links.webcast" target="_blank" class="watch-btn">
              📺 Watch
            </a>
          </div>
        </div>
      </div>
    </div>
    
    <div class="pagination" v-if="filteredLaunches.length > itemsPerPage">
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
  name: 'Launches',
  data() {
    return {
      launches: [],
      filteredLaunches: [],
      loading: true,
      error: null,
      selectedFilter: 'all',
      searchTerm: '',
      currentPage: 1,
      itemsPerPage: 9
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.filteredLaunches.length / this.itemsPerPage)
    },
    paginatedLaunches() {
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return this.filteredLaunches.slice(start, end)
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
        
        // Obtener lanzamientos y cohetes
        const [launchesResponse, rocketsResponse] = await Promise.all([
          axios.get('https://api.spacexdata.com/v4/launches'),
          axios.get('https://api.spacexdata.com/v4/rockets')
        ])
        
        // Crear mapa de cohetes por ID
        const rocketsMap = {}
        rocketsResponse.data.forEach(rocket => {
          rocketsMap[rocket.id] = rocket
        })
        
        // Combinar datos
        this.launches = launchesResponse.data.map(launch => ({
          ...launch,
          rocket: rocketsMap[launch.rocket]
        })).sort((a, b) => new Date(b.date_utc) - new Date(a.date_utc))
        
        this.filteredLaunches = [...this.launches]
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    applyFilter() {
      let filtered = [...this.launches]
      
      // Aplicar filtro por estado
      if (this.selectedFilter === 'success') {
        filtered = filtered.filter(launch => launch.success === true)
      } else if (this.selectedFilter === 'failure') {
        filtered = filtered.filter(launch => launch.success === false && new Date(launch.date_utc) < new Date())
      } else if (this.selectedFilter === 'upcoming') {
        filtered = filtered.filter(launch => new Date(launch.date_utc) > new Date())
      }
      
      // Aplicar búsqueda
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase()
        filtered = filtered.filter(launch => 
          launch.name.toLowerCase().includes(term) ||
          (launch.details && launch.details.toLowerCase().includes(term)) ||
          (launch.rocket?.name && launch.rocket.name.toLowerCase().includes(term))
        )
      }
      
      this.filteredLaunches = filtered
      this.currentPage = 1
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    getStatus(launch) {
      if (new Date(launch.date_utc) > new Date()) {
        return 'Upcoming'
      }
      return launch.success ? 'Success' : 'Failed'
    },
    getStatusClass(launch) {
      if (new Date(launch.date_utc) > new Date()) {
        return 'upcoming'
      }
      return launch.success ? 'success' : 'failure'
    },
    truncateText(text, maxLength) {
      if (!text) return ''
      return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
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

.filters {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: center;
  flex-wrap: wrap;
}

.filter-select, .search-input {
  padding: 0.8rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 1rem;
}

.search-input {
  min-width: 250px;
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

.launches-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.launch-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 1.5rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  gap: 1rem;
}

.launch-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.launch-card.upcoming {
  border-left: 4px solid var(--accent-color);
}

.launch-image {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
}

.launch-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 6px;
}

.launch-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.launch-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.launch-header h3 {
  color: var(--text-primary);
  font-size: 1.2rem;
  margin: 0;
}

.status {
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: bold;
  white-space: nowrap;
}

.status.success {
  background-color: #28a745;
  color: white;
}

.status.failure {
  background-color: #dc3545;
  color: white;
}

.status.upcoming {
  background-color: var(--accent-color);
  color: white;
}

.launch-info p {
  margin: 0.3rem 0;
  color: var(--text-secondary);
}

.details {
  font-style: italic;
  line-height: 1.4;
}

.launch-actions {
  margin-top: auto;
}

.watch-btn {
  background-color: #ff4757;
  color: white;
  text-decoration: none;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  display: inline-block;
  transition: background-color 0.3s ease;
}

.watch-btn:hover {
  background-color: #ff3742;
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

@media (max-width: 768px) {
  .launch-card {
    flex-direction: column;
    text-align: center;
  }
  
  .launch-image {
    align-self: center;
  }
  
  .launch-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
