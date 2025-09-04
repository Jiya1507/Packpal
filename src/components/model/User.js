// Browser-compatible User model
class User {
    constructor(data = {}) {
      this.id = data.id || null;
      this.firstName = data.firstName || '';
      this.lastName = data.lastName || '';
      this.email = data.email || '';
      this.password = data.password || '';
      this.googleId = data.googleId || null;
      this.createdAt = data.createdAt || new Date();
      this.lastLogin = data.lastLogin || new Date();
    }
  
    // Validate user data
    validate() {
      const errors = [];
  
      if (!this.firstName) {
        errors.push('First name is required');
      }
  
      if (!this.lastName) {
        errors.push('Last name is required');
      }
  
      if (!this.email) {
        errors.push('Email is required');
      } else if (!this.isValidEmail(this.email)) {
        errors.push('Please enter a valid email');
      }
  
      if (!this.password && !this.googleId) {
        errors.push('Password is required');
      } else if (this.password && this.password.length < 6) {
        errors.push('Password must be at least 6 characters long');
      }
  
      return errors;
    }
  
    // Check if email is valid
    isValidEmail(email) {
      const emailRegex = /^\w+([.-]?\w+)@\w+([.-]?\w+)(\.\w{2,3})+$/;
      return emailRegex.test(email);
    }
  
    // Convert to plain object (for storage)
    toJSON() {
      return {
        id: this.id,
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
        googleId: this.googleId,
        createdAt: this.createdAt,
        lastLogin: this.lastLogin
      };
    }
  
    // Create from plain object
    static fromJSON(data) {
      return new User(data);
    }
  }
  
  export default User;