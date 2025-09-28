// services/api.js - API service functions (placeholder)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    if (config.body && typeof config.body !== 'string') {
      config.body = JSON.stringify(config.body);
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: credentials,
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: userData,
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  // User endpoints
  async getProfile() {
    return this.request('/user/profile');
  }

  async updateProfile(userData) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: userData,
    });
  }

  // Workout endpoints
  async getWorkouts() {
    return this.request('/workouts');
  }

  async createWorkout(workoutData) {
    return this.request('/workouts', {
      method: 'POST',
      body: workoutData,
    });
  }

  async updateWorkout(id, workoutData) {
    return this.request(`/workouts/${id}`, {
      method: 'PUT',
      body: workoutData,
    });
  }

  async deleteWorkout(id) {
    return this.request(`/workouts/${id}`, {
      method: 'DELETE',
    });
  }

  // Nutrition endpoints
  async getMeals(date) {
    return this.request(`/nutrition/meals?date=${date}`);
  }

  async addMeal(mealData) {
    return this.request('/nutrition/meals', {
      method: 'POST',
      body: mealData,
    });
  }

  async searchFood(query) {
    return this.request(`/nutrition/search?q=${encodeURIComponent(query)}`);
  }

  // Progress endpoints
  async getProgressData(timeRange = 'week') {
    return this.request(`/progress?range=${timeRange}`);
  }

  async addWeightEntry(weightData) {
    return this.request('/progress/weight', {
      method: 'POST',
      body: weightData,
    });
  }

  // Goals endpoints
  async getGoals() {
    return this.request('/goals');
  }

  async createGoal(goalData) {
    return this.request('/goals', {
      method: 'POST',
      body: goalData,
    });
  }

  async updateGoal(id, goalData) {
    return this.request(`/goals/${id}`, {
      method: 'PUT',
      body: goalData,
    });
  }

  // Community endpoints
  async getFeed() {
    return this.request('/community/feed');
  }

  async getFriends() {
    return this.request('/community/friends');
  }

  async getChallenges() {
    return this.request('/community/challenges');
  }

  async joinChallenge(challengeId) {
    return this.request(`/community/challenges/${challengeId}/join`, {
      method: 'POST',
    });
  }
}

export default new ApiService();