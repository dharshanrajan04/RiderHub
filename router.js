import { views } from './views.js';
import { ApiClient } from './api-client.js';

const getEmbedUrl = (url) => {
  if (!url) return 'https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed';
  if (url.includes('output=embed') || url.includes('/embed')) return url;
  if (!url.startsWith('http')) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(url)}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
  }
  return url.includes('?') ? `${url}&output=embed` : `${url}?output=embed`;
};

// Dynamic animations & High-tech elements
window.showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-notification p-4 rounded-xl flex items-center gap-3 border pointer-events-auto min-w-[280px] max-w-sm`;
  
  const icon = type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info';
  const iconColor = type === 'success' ? 'text-green-500' : type === 'error' ? 'text-red-500' : 'text-primary';
  
  toast.innerHTML = `
    <span class="material-symbols-outlined ${iconColor}">${icon}</span>
    <div class="flex-1 min-w-0">
      <p class="font-label-caps text-[10px] text-outline uppercase tracking-wider">SYSTEM ALERT</p>
      <p class="font-body-md text-xs text-primary font-medium mt-0.5">${message}</p>
    </div>
    <button class="material-symbols-outlined text-[16px] text-outline hover:text-white ml-2" onclick="this.parentElement.classList.add('toast-slide-out'); setTimeout(() => this.parentElement.remove(), 300)">close</button>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.add('toast-slide-out');
      setTimeout(() => toast.remove(), 300);
    }
  }, 4000);
};

window.animateValue = (obj, start, end, duration) => {
  if (!obj) return;
  let startTimestamp = null;
  obj.classList.add('counter-scale-up');
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const val = Math.floor(progress * (end - start) + start);
    
    if (obj.id.includes('budget')) {
      obj.textContent = '₹' + val.toLocaleString();
    } else if (obj.id.includes('distance') || obj.id.includes('odometer')) {
      obj.textContent = val.toLocaleString() + ' KM';
    } else if (obj.id.includes('speed')) {
      obj.textContent = val.toString();
    } else {
      obj.textContent = val.toString().padStart(2, '0');
    }
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.classList.remove('counter-scale-up');
      if (obj.id.includes('budget')) {
        obj.textContent = '₹' + end.toLocaleString();
      } else if (obj.id.includes('distance') || obj.id.includes('odometer')) {
        obj.textContent = end.toLocaleString() + ' KM';
      } else if (obj.id.includes('speed')) {
        obj.textContent = end.toString();
      } else {
        obj.textContent = end.toString().padStart(2, '0');
      }
    }
  };
  window.requestAnimationFrame(step);
};

class Router {
  constructor() {
    window.currentRiderId = window.currentRiderId || 'rider-alex';

    this.routes = {
      '': 'landing',
      '/': 'landing',
      '/auth': 'auth',
      '/dashboard': 'dashboard',
      '/team': 'team',
      '/vault': 'vault',
      '/garage': 'garage',
      '/reviews': 'reviews',
      '/rides': 'rides',
      '/ride': 'rides',
      '/documents': 'documents',
      '/settings': 'settings',
      '/networks': 'networks'
    };

    let savedTrip = null;
    try {
      const activeTripStr = localStorage.getItem('activeTrip');
      if (activeTripStr) {
        savedTrip = JSON.parse(activeTripStr);
      }
    } catch (e) {
      console.error('Error parsing activeTrip from localStorage:', e);
    }

    window.activeTrip = window.activeTrip || savedTrip || {
      id: "trans-alpine",
      name: "Trans-Alpine Crossing",
      location: "Milan to Stelvio Pass",
      distance: 1240,
      fleet: 8,
      map_link: "https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed",
      days: 2,
      budget: 50000,
      date: "2026-06-15",
      time: "08:00",
      stay: "Grand Hotel Stelvio",
      code: "RH-8829"
    };

    let savedMembers = [];
    try {
      const savedMembersStr = localStorage.getItem('activeTripMembers');
      if (savedMembersStr) {
        savedMembers = JSON.parse(savedMembersStr);
      }
    } catch (e) {
      console.error('Error parsing activeTripMembers from localStorage:', e);
    }
    
    if (!savedMembers || savedMembers.length === 0) {
      window.activeTripMembers = [
        { name: "Marcus Vane", bike: "BMW R1250GS" },
        { name: "Jaxson Thorne", bike: "BMW R1250GS" }
      ];
      try {
        localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
      } catch (err) {
        console.error(err);
      }
    } else {
      window.activeTripMembers = savedMembers;
    }

    let savedStops = [];
    try {
      const savedStopsStr = localStorage.getItem('activeTripStops');
      if (savedStopsStr) {
        savedStops = JSON.parse(savedStopsStr);
      }
    } catch (e) {
      console.error('Error parsing activeTripStops from localStorage:', e);
    }
    window.activeTripStops = window.activeTripStops || (savedStops.length ? savedStops : []);

    window.addEventListener('hashchange', () => this.handleRouting());
    window.addEventListener('load', async () => {
      await this.resolveUpcomingTrip();
      this.handleRouting();
      this.bindGlobalEvents();
    });
  }

  async resolveUpcomingTrip() {
    try {
      // If we already have a valid active trip that is not Completed, don't overwrite it
      const savedTripStr = localStorage.getItem('activeTrip');
      if (savedTripStr) {
        const saved = JSON.parse(savedTripStr);
        if (saved && saved.status !== 'Completed') {
          window.activeTrip = saved;
          return;
        }
      }

      if (!window.ApiClient || !window.ApiClient.trips || !window.ApiClient.trips.getAll) return;
      const trips = await ApiClient.trips.getAll();
      if (!trips || trips.length === 0) return;

      const upcoming = trips
        .filter(t => t.status !== 'Completed')
        .map(t => {
          const dateStr = t.date || (t.created_at ? t.created_at.split('T')[0] : '2026-06-15');
          const timeStr = t.time || `${t.hours || '12'}:${t.mins || '00'}`;
          return { ...t, parsedDate: new Date(`${dateStr}T${timeStr}`), dateStr, timeStr };
        })
        .sort((a, b) => a.parsedDate - b.parsedDate);

      if (upcoming.length > 0) {
        const closest = upcoming[0];
        const budgetData = await ApiClient.budget.get(closest.id);
        window.activeTrip = {
          id: closest.id,
          name: closest.name,
          location: closest.name.includes('Alpine') ? 'Milan to Stelvio Pass' :
                    closest.name.includes('Coastal') ? 'Amalfi Coast Route' :
                    closest.name.includes('Desert') ? 'Sahara Route' : 'Milan to Stelvio Pass',
          distance: parseInt(closest.distance) || 850,
          fleet: parseInt(closest.riders) || 5,
          altitude: parseInt(closest.altitude) || 2800,
          days: parseInt(closest.days) || 1,
          budget: closest.budget !== undefined && closest.budget !== null ? parseFloat(closest.budget) : (budgetData ? parseFloat(budgetData.total_budget) : 50000),
          date: closest.dateStr,
          time: closest.timeStr,
          code: closest.id.substring(0, 7).toUpperCase(),
          stay: closest.stay || 'Grand Hotel Stelvio',
          status: closest.status
        };
        localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        
        // Also fetch team members and pit stops
        try {
          const members = await ApiClient.team.getByTrip(closest.id);
          window.activeTripMembers = (members && members.length) ? members.map(m => ({ name: m.name, bike: m.bike || 'BMW R1250GS' })) : [];
          localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
        } catch (e) {}

        try {
          const stops = await ApiClient.pitStops.getByTrip(closest.id);
          window.activeTripStops = (stops && stops.length) ? stops.map(s => ({ name: s.name, time: '10:30 AM', distance: '15.2 KM', desc: s.review })) : [];
          localStorage.setItem('activeTripStops', JSON.stringify(window.activeTripStops));
        } catch (e) {}
      }
    } catch (e) {
      console.error('Failed to resolve default active trip:', e);
    }
  }

  bindGlobalEvents() {
    // Synchronize Location -> Map Link and Days <-> Date calculations dynamically
    const syncDaysToDate = (daysInput, dateInput) => {
      const days = parseInt(daysInput.value);
      if (!isNaN(days) && days >= 0) {
        const d = new Date();
        d.setDate(d.getDate() + days);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        dateInput.value = `${yyyy}-${mm}-${dd}`;
      }
    };

    const syncDateToDays = (dateInput, daysInput) => {
      const selectedDate = new Date(dateInput.value);
      if (!isNaN(selectedDate.getTime())) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);
        const diffTime = selectedDate.getTime() - today.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
        daysInput.value = diffDays >= 0 ? diffDays : 0;
      }
    };

    // Create Trip Form Binding
    const createLoc = document.getElementById('trip-input-location');
    const createMap = document.getElementById('trip-input-map-link');
    const createDays = document.getElementById('trip-input-days');
    const createDate = document.getElementById('trip-input-date');

    if (createLoc && createMap) {
      createLoc.addEventListener('input', () => {
        const val = createLoc.value.trim();
        createMap.value = val ? `https://maps.google.com/?q=${encodeURIComponent(val)}` : '';
      });
    }
    if (createDays && createDate) {
      createDays.addEventListener('input', () => syncDaysToDate(createDays, createDate));
      createDate.addEventListener('input', () => syncDateToDays(createDate, createDays));
      createDate.addEventListener('change', () => syncDateToDays(createDate, createDays));
    }

    // Edit Trip Form Binding
    const editLoc = document.getElementById('edit-trip-location');
    const editMap = document.getElementById('edit-trip-map-link');
    const editDays = document.getElementById('edit-trip-days');
    const editDate = document.getElementById('edit-trip-date');

    if (editLoc && editMap) {
      editLoc.addEventListener('input', () => {
        const val = editLoc.value.trim();
        editMap.value = val ? `https://maps.google.com/?q=${encodeURIComponent(val)}` : '';
      });
    }
    if (editDays && editDate) {
      editDays.addEventListener('input', () => syncDaysToDate(editDays, editDate));
      editDate.addEventListener('input', () => syncDateToDays(editDate, editDays));
      editDate.addEventListener('change', () => syncDateToDays(editDate, editDays));
    }

    // Modal buttons in index.html
    document.getElementById('nav-btn-create')?.addEventListener('click', () => {
      document.getElementById('create-trip-modal')?.classList.remove('hidden');
    });

    document.getElementById('nav-btn-create-bar')?.addEventListener('click', () => {
      document.getElementById('create-trip-modal')?.classList.remove('hidden');
    });

    document.getElementById('nav-btn-passport-bar')?.addEventListener('click', async () => {
      try {
        const riderId = window.currentRiderId || 'rider-alex';
        const profile = await ApiClient.riders.getById(riderId);
        if (profile) {
          document.getElementById('passport-name').textContent = profile.name || '';
          document.getElementById('passport-pic').src = profile.profile_pic || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk5B_';
          document.getElementById('passport-tier').textContent = `Alpha Rider • ${profile.tier || 'PRO'} Tier`;
          document.getElementById('passport-phone').textContent = profile.phone || 'Not Specified';
          document.getElementById('passport-location').textContent = profile.location || 'Not Specified';
          
          // Fetch owner's primary bike
          const bikes = await ApiClient.bikes.getByOwner(riderId);
          const primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
          const bikeEl = document.getElementById('passport-bike');
          if (bikeEl) {
            bikeEl.textContent = primaryBike ? `${primaryBike.brand} ${primaryBike.model} (${primaryBike.year})` : 'No Machine Selected';
          }

          // Set dynamic technical reference IDs
          const upperId = riderId.replace('rider-', '').toUpperCase();
          const refIdEl = document.getElementById('passport-ref-id');
          if (refIdEl) refIdEl.textContent = `Auth Ref: RH-${upperId}-GX901-T`;
          const idTextEl = document.getElementById('passport-id-text');
          if (idTextEl) idTextEl.textContent = `ID: RH-${upperId}-8392`;

          document.getElementById('passport-modal')?.classList.remove('hidden');
        }
      } catch (error) {
        console.error('Error opening passport modal:', error);
      }
    });

    document.getElementById('modal-close-create')?.addEventListener('click', () => {
      document.getElementById('create-trip-modal')?.classList.add('hidden');
    });

    document.getElementById('nav-btn-join')?.addEventListener('click', () => {
      document.getElementById('join-trip-modal')?.classList.remove('hidden');
    });

    document.getElementById('modal-close-join')?.addEventListener('click', () => {
      document.getElementById('join-trip-modal')?.classList.add('hidden');
    });

    // Close Add Member modal
    document.getElementById('modal-close-member')?.addEventListener('click', () => {
      document.getElementById('add-member-modal')?.classList.add('hidden');
    });

    // Close Add Stop modal
    document.getElementById('modal-close-stop')?.addEventListener('click', () => {
      document.getElementById('add-stop-modal')?.classList.add('hidden');
    });

    // Add Member form submit
    document.getElementById('add-member-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('member-input-name').value;
      const bike = document.getElementById('member-input-bike').value;

      window.activeTripMembers.push({ name, bike });

      // If activeTrip exists, increment fleet
      if (window.activeTrip) {
        window.activeTrip.fleet = (window.activeTrip.fleet || 0) + 1;
        try {
          localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        } catch (err) {
          console.error(err);
        }
      }

      try {
        localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
      } catch (err) {
        console.error(err);
      }

      // Hide modal & reset form
      document.getElementById('add-member-modal')?.classList.add('hidden');
      document.getElementById('add-member-form').reset();

      // Re-render
      this.handleRouting();
    });

    // Add Stop form submit
    document.getElementById('add-stop-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('stop-input-name').value;
      const time = document.getElementById('stop-input-time').value;
      const distance = document.getElementById('stop-input-distance').value;
      const desc = document.getElementById('stop-input-desc').value;

      window.activeTripStops.push({ name, time, distance, desc });

      try {
        localStorage.setItem('activeTripStops', JSON.stringify(window.activeTripStops));
      } catch (err) {
        console.error(err);
      }

      // Hide modal & reset form
      document.getElementById('add-stop-modal')?.classList.add('hidden');
      document.getElementById('add-stop-form').reset();

      // Re-render
      this.handleRouting();
    });

    // Form Submissions
    document.getElementById('create-trip-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('trip-input-name').value;
      const location = document.getElementById('trip-input-location').value;
      const distance = parseInt(document.getElementById('trip-input-distance').value) || 1240;
      const fleet = parseInt(document.getElementById('trip-input-fleet').value) || 8;
      const map_link = document.getElementById('trip-input-map-link').value;
      const days = parseInt(document.getElementById('trip-input-days').value) || 2;
      const budget = parseFloat(document.getElementById('trip-input-budget').value) || 50000;
      const stay = document.getElementById('trip-input-stay').value;
      const date = document.getElementById('trip-input-date').value;
      const time = document.getElementById('trip-input-time').value;
      
      const randomCode = 'RH-' + Math.floor(1000 + Math.random() * 9000);
      const newTripId = 'trip-' + Math.random().toString(36).substr(2, 9);
      
      window.activeTrip = { 
        id: newTripId,
        name, 
        location,
        distance, 
        fleet, 
        altitude: 2800, 
        map_link,
        days, 
        budget,
        stay,
        date,
        time,
        code: randomCode, 
        isJoined: false 
      };
      
      try {
        localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        window.activeTripMembers = [];
        window.activeTripStops = [];
        localStorage.setItem('activeTripMembers', JSON.stringify([]));
        localStorage.setItem('activeTripStops', JSON.stringify([]));
      } catch (err) {
        console.error(err);
      }

      if (window.ApiClient && window.ApiClient.trips && window.ApiClient.trips.create) {
        const apiTrip = {
          id: newTripId,
          name: name,
          distance: distance + ' KM',
          riders: fleet + ' RIDERS',
          altitude: '2.8K M',
          days: days.toString().padStart(2, '0'),
          hours: time ? time.split(':')[0] : '12',
          mins: time ? time.split(':')[1] : '00',
          status: 'Pre-Flight',
          map_link: map_link || '',
          date: date,
          time: time,
          stay: stay,
          budget: budget
        };
        try {
          await window.ApiClient.trips.create(apiTrip);
        } catch (err) {
          console.error(err);
        }
      }
      
      if (window.ApiClient && window.ApiClient.budget && window.ApiClient.budget.save) {
        try {
          await window.ApiClient.budget.save(newTripId, budget);
        } catch (err) {
          console.error(err);
        }
      }
      
      // Update header badge
      const badge = document.getElementById('header-trip-badge');
      if (badge) {
        badge.textContent = `TRIP: ${randomCode}`;
      }

      // Hide modal
      document.getElementById('create-trip-modal')?.classList.add('hidden');
      
      // Reset form
      document.getElementById('create-trip-form').reset();
      
      // Redirect to dashboard to see the newly created trip!
      window.location.hash = '#/dashboard';
      this.handleRouting(); // Re-trigger routing to apply data values
    });

    document.getElementById('join-trip-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('trip-input-code').value.toUpperCase();
      
      window.activeTrip = {
        name: "Joined: " + code,
        distance: 850,
        fleet: 5,
        altitude: 1800,
        map_link: "https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed",
        days: 1,
        code: code,
        isJoined: true
      };

      try {
        localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        window.activeTripMembers = [];
        window.activeTripStops = [];
        localStorage.setItem('activeTripMembers', JSON.stringify([]));
        localStorage.setItem('activeTripStops', JSON.stringify([]));
      } catch (err) {
        console.error(err);
      }

      // Update header badge
      const badge = document.getElementById('header-trip-badge');
      if (badge) {
        badge.textContent = `TRIP: ${code}`;
      }

      // Hide modal
      document.getElementById('join-trip-modal')?.classList.add('hidden');
      
      // Reset form
      document.getElementById('join-trip-form').reset();
      
      // Redirect to dashboard
      window.location.hash = '#/dashboard';
      this.handleRouting();
    });

    // Close Edit Trip modal
    document.getElementById('modal-close-edit-trip')?.addEventListener('click', () => {
      document.getElementById('edit-trip-modal')?.classList.add('hidden');
    });

    // Click on header badge to edit active trip details
    document.getElementById('header-trip-badge')?.addEventListener('click', () => {
      if (window.activeTrip) {
        document.getElementById('edit-trip-name').value = window.activeTrip.name;
        document.getElementById('edit-trip-location').value = window.activeTrip.location || '';
        document.getElementById('edit-trip-distance').value = window.activeTrip.distance || 0;
        document.getElementById('edit-trip-fleet').value = window.activeTrip.fleet || 0;
        document.getElementById('edit-trip-map-link').value = window.activeTrip.map_link || '';
        document.getElementById('edit-trip-days').value = window.activeTrip.days || 0;
        document.getElementById('edit-trip-budget').value = window.activeTrip.budget || 0;
        document.getElementById('edit-trip-stay').value = window.activeTrip.stay || '';
        document.getElementById('edit-trip-date').value = window.activeTrip.date || '';
        document.getElementById('edit-trip-time').value = window.activeTrip.time || '';
      }
      document.getElementById('edit-trip-modal')?.classList.remove('hidden');
    });

    // Edit Trip form submit
    document.getElementById('edit-trip-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('edit-trip-name').value;
      const location = document.getElementById('edit-trip-location').value;
      const distance = parseInt(document.getElementById('edit-trip-distance').value) || 0;
      const fleet = parseInt(document.getElementById('edit-trip-fleet').value) || 0;
      const map_link = document.getElementById('edit-trip-map-link').value;
      const days = parseInt(document.getElementById('edit-trip-days').value) || 0;
      const budget = parseFloat(document.getElementById('edit-trip-budget').value) || 0;
      const stay = document.getElementById('edit-trip-stay').value;
      const date = document.getElementById('edit-trip-date').value;
      const time = document.getElementById('edit-trip-time').value;

      if (window.activeTrip) {
        window.activeTrip.name = name;
        window.activeTrip.location = location;
        window.activeTrip.distance = distance;
        window.activeTrip.fleet = fleet;
        window.activeTrip.altitude = 2800;
        window.activeTrip.map_link = map_link;
        window.activeTrip.days = days;
        window.activeTrip.budget = budget;
        window.activeTrip.stay = stay;
        window.activeTrip.date = date;
        window.activeTrip.time = time;

        try {
          localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        } catch (err) {
          console.error(err);
        }

        if (window.ApiClient && window.ApiClient.trips && window.ApiClient.trips.update) {
          const apiTrip = {
            name: name,
            distance: distance + ' KM',
            riders: fleet + ' RIDERS',
            altitude: '2.8K M',
            days: days.toString().padStart(2, '0'),
            hours: time ? time.split(':')[0] : '12',
            mins: time ? time.split(':')[1] : '00',
            status: window.activeTrip.status || 'Pre-Flight',
            map_link: map_link || '',
            date: date,
            time: time,
            stay: stay,
            budget: budget
          };
          window.ApiClient.trips.update(window.activeTrip.id, apiTrip).catch(console.error);
        }

        if (window.ApiClient && window.ApiClient.budget && window.ApiClient.budget.save) {
          window.ApiClient.budget.save(window.activeTrip.id, budget).catch(console.error);
        }
      }

      // Hide modal
      document.getElementById('edit-trip-modal')?.classList.add('hidden');

      // Re-render
      this.handleRouting();
    });
    // Close Passport modal
    document.getElementById('modal-close-passport')?.addEventListener('click', () => {
      document.getElementById('passport-modal')?.classList.add('hidden');
    });
    document.getElementById('btn-close-passport-modal')?.addEventListener('click', () => {
      document.getElementById('passport-modal')?.classList.add('hidden');
    });

    // Close Edit Profile modal
    document.getElementById('modal-close-profile')?.addEventListener('click', () => {
      document.getElementById('edit-profile-modal')?.classList.add('hidden');
    });

    // Profile picture file input — live preview & store as data URL
    document.getElementById('edit-profile-pic-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert('Image must be under 5 MB.');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        // Store in hidden input
        document.getElementById('edit-profile-pic').value = dataUrl;
        // Show preview
        const preview = document.getElementById('edit-profile-pic-preview');
        const placeholder = document.getElementById('edit-profile-pic-placeholder');
        const label = document.getElementById('edit-profile-pic-label');
        if (preview) {
          preview.src = dataUrl;
          preview.classList.remove('hidden');
        }
        if (placeholder) placeholder.classList.add('hidden');
        if (label) label.textContent = file.name.length > 20 ? file.name.slice(0, 18) + '…' : file.name;
      };
      reader.readAsDataURL(file);
    });

    // Handle Edit Profile Form submit
    document.getElementById('edit-profile-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const newName = document.getElementById('edit-profile-name').value;
      const newPic = document.getElementById('edit-profile-pic').value;  // data URL or existing URL
      const newPhone = document.getElementById('edit-profile-phone').value;
      const newLocation = document.getElementById('edit-profile-location').value;
      const newAbout = document.getElementById('edit-profile-about').value;

      try {
        const riderId = window.currentRiderId || 'rider-alex';
        // Fetch current profile to preserve non-form fields (tier, speed, status)
        const currentProfile = await ApiClient.riders.getById(riderId);
        
        await ApiClient.riders.update(riderId, {
          name: newName,
          phone: newPhone,
          location: newLocation,
          aboutme: newAbout,
          tier: currentProfile?.tier || 'ADVANCED',
          speed: currentProfile?.speed || '96 km/h',
          status: currentProfile?.status || 'Active',
          profile_pic: newPic || currentProfile?.profile_pic || ''
        });

        // Close modal
        document.getElementById('edit-profile-modal')?.classList.add('hidden');
        
        // Re-render view
        this.handleRouting();
      } catch (error) {
        console.error('Error updating profile:', error);
        alert('Failed to update profile.');
      }
    });
    // ==================== LOG SERVICE MODAL ====================

    // Close log service modal
    document.getElementById('modal-close-log-service')?.addEventListener('click', () => {
      document.getElementById('log-service-modal')?.classList.add('hidden');
    });

    // Helper: icon for service type
    const serviceIcon = (type) => {
      const icons = {
        'Oil Change': 'oil_barrel', 'Full Service': 'build', 'Tire Replacement': 'tire_repair',
        'Chain & Sprocket': 'link', 'Brake Service': 'emergency_brake', 'Battery Replacement': 'battery_charging_full',
        'Air Filter': 'air', 'Spark Plugs': 'bolt', 'Coolant Flush': 'water_drop', 'Other': 'handyman'
      };
      return icons[type] || 'handyman';
    };

    // Render service history list inside the modal (DB backed)
    window.renderServiceHistory = async (bikeId) => {
      const list = document.getElementById('service-history-list');
      if (!list) return;
      try {
        const logs = await ApiClient.bikes.getServiceLogs(bikeId);
        if (logs.length === 0) {
          list.innerHTML = '<p class="font-label-caps text-[10px] text-outline/50 text-center py-4">No service records yet.</p>';
          return;
        }
        list.innerHTML = logs.map((log) => {
          return `
            <div class="glass-panel rounded-lg p-4 flex items-start gap-3 group relative">
              <div class="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 border border-primary/20">
                <span class="material-symbols-outlined text-primary text-[18px]">${serviceIcon(log.type)}</span>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between">
                  <p class="font-label-caps text-[11px] text-primary font-bold">${log.type}</p>
                  <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button class="text-outline hover:text-primary transition-colors" onclick="window.editServiceLog('${bikeId}', '${log.id}')" title="Edit">
                      <span class="material-symbols-outlined text-[16px]">edit</span>
                    </button>
                    <button class="text-outline hover:text-error transition-colors" onclick="window.deleteServiceLog('${bikeId}', '${log.id}')" title="Delete">
                      <span class="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </div>
                <p class="font-label-caps text-[9px] text-outline">${log.date || '—'} · ${log.mileage ? log.mileage.toLocaleString() + ' KM' : '—'}</p>
                ${log.notes ? `<p class="font-body-md text-[11px] text-on-surface-variant mt-1 truncate">${log.notes}</p>` : ''}
                <div class="flex flex-wrap gap-2 mt-1.5">
                  ${log.cost ? `<span class="bg-surface-container px-2 py-0.5 rounded font-label-caps text-[9px] text-outline border border-white/5">₹${parseFloat(log.cost).toLocaleString()}</span>` : ''}
                  ${log.next_km ? `<span class="bg-primary/10 px-2 py-0.5 rounded font-label-caps text-[9px] text-primary border border-primary/20">Next: ${parseInt(log.next_km).toLocaleString()} KM</span>` : ''}
                </div>
              </div>
            </div>`;
        }).join('');
      } catch (err) {
        console.error('Failed to render service history:', err);
        list.innerHTML = '<p class="font-label-caps text-[10px] text-error text-center py-4">Failed to load records.</p>';
      }
    };

    // Edit a service log entry — pre-fills the form
    window.editServiceLog = async (bikeId, logId) => {
      try {
        const logs = await ApiClient.bikes.getServiceLogs(bikeId);
        const log = logs.find(l => l.id === logId);
        if (!log) return;
        document.getElementById('log-service-bike-id').value = bikeId;
        document.getElementById('log-service-mileage').value = log.mileage || '';
        document.getElementById('log-service-type').value = log.type || 'Oil Change';
        document.getElementById('log-service-date').value = log.date || '';
        document.getElementById('log-service-next-km').value = log.next_km || '';
        document.getElementById('log-service-cost').value = log.cost || '';
        document.getElementById('log-service-notes').value = log.notes || '';
        // Store editing index on submit button
        const submitBtn = document.getElementById('log-service-submit-btn');
        submitBtn.dataset.editLogId = logId;
        submitBtn.textContent = 'Update Service Record';
      } catch (err) {
        console.error('Failed to edit log:', err);
      }
    };

    // Delete a service log entry
    window.deleteServiceLog = async (bikeId, logId) => {
      if (!confirm('Delete this service record?')) return;
      try {
        await ApiClient.bikes.deleteServiceLog(bikeId, logId);
        await window.renderServiceHistory(bikeId);
      } catch (err) {
        console.error('Failed to delete log:', err);
      }
    };

    // Log Service form submit
    document.getElementById('log-service-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bikeId = document.getElementById('log-service-bike-id').value;
      const mileage = document.getElementById('log-service-mileage').value;
      const type    = document.getElementById('log-service-type').value;
      const date    = document.getElementById('log-service-date').value;
      const nextKm  = document.getElementById('log-service-next-km').value;
      const cost    = document.getElementById('log-service-cost').value;
      const notes   = document.getElementById('log-service-notes').value.trim();

      const submitBtn = document.getElementById('log-service-submit-btn');
      const editLogId = submitBtn.dataset.editLogId;

      try {
        if (editLogId !== undefined && editLogId !== '') {
          await ApiClient.bikes.updateServiceLog(bikeId, editLogId, {
            type, date, mileage: mileage ? parseInt(mileage) : null, next_km: nextKm ? parseInt(nextKm) : null, cost: cost ? parseFloat(cost) : null, notes
          });
          delete submitBtn.dataset.editLogId;
          submitBtn.textContent = 'Save Service Record';
        } else {
          const logId = 'log-' + Math.random().toString(36).substr(2, 9);
          await ApiClient.bikes.addServiceLog(bikeId, {
            id: logId, type, date, mileage: mileage ? parseInt(mileage) : null, next_km: nextKm ? parseInt(nextKm) : null, cost: cost ? parseFloat(cost) : null, notes
          });
        }

        // Save mileage as the bike's current odometer in database
        if (mileage) {
          await ApiClient.bikes.updateOdometer(bikeId, parseInt(mileage));
          
          // Update odometer display on active views if elements are on page
          const mileageEl = document.getElementById('current-ride-mileage');
          if (mileageEl) mileageEl.textContent = parseInt(mileage).toLocaleString() + ' KM';
          
          const rideOdometerEl = document.getElementById('ride-metric-odometer');
          if (rideOdometerEl) rideOdometerEl.textContent = parseInt(mileage).toLocaleString() + ' KM';
        }

        // Reset form fields (keep modal open to show history)
        document.getElementById('log-service-form').reset();
        await window.renderServiceHistory(bikeId);
      } catch (err) {
        console.error('Failed to save service record:', err);
        alert('Failed to save service record.');
      }
    });

    // ============================================================

    // Close Add Bike modal
    document.getElementById('modal-close-bike')?.addEventListener('click', () => {
      document.getElementById('add-bike-modal')?.classList.add('hidden');
    });

    // Bike photo file input — live preview & store as data URL
    document.getElementById('bike-input-photo-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert('Image must be under 5 MB.');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        document.getElementById('bike-input-photo').value = dataUrl;
        const preview = document.getElementById('bike-photo-preview');
        const placeholder = document.getElementById('bike-photo-placeholder');
        const label = document.getElementById('bike-photo-label');
        if (preview) { preview.src = dataUrl; preview.classList.remove('hidden'); }
        if (placeholder) placeholder.classList.add('hidden');
        if (label) label.textContent = file.name.length > 20 ? file.name.slice(0, 18) + '…' : file.name;
      };
      reader.readAsDataURL(file);
    });

    // Handle Add Bike form submit
    document.getElementById('add-bike-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const brand = document.getElementById('bike-input-brand').value;
      const model = document.getElementById('bike-input-model').value;
      const year = parseInt(document.getElementById('bike-input-year').value) || new Date().getFullYear();
      const cc = document.getElementById('bike-input-cc').value;
      const pkg = document.getElementById('bike-input-package').value;
      const mode = document.getElementById('bike-input-mode').value;
      const photo = document.getElementById('bike-input-photo').value;
      const isPrimary = document.getElementById('bike-input-primary').checked ? 1 : 0;
      
      const riderId = window.currentRiderId || 'rider-alex';
      const newBikeId = 'bike-' + Math.random().toString(36).substr(2, 9);
      
      try {
        await ApiClient.bikes.create({
          id: newBikeId,
          name: `${brand} ${model}`,
          brand,
          model,
          year,
          cc,
          package: pkg,
          mode,
          photo,
          is_primary: isPrimary,
          owner_id: riderId
        });
        
        if (isPrimary) {
          await ApiClient.bikes.setPrimary(newBikeId);
        }
        
        // Hide modal and reset form
        document.getElementById('add-bike-modal')?.classList.add('hidden');
        document.getElementById('add-bike-form').reset();
        // Reset bike photo upload widget
        document.getElementById('bike-input-photo').value = '';
        const preview = document.getElementById('bike-photo-preview');
        const placeholder = document.getElementById('bike-photo-placeholder');
        const label = document.getElementById('bike-photo-label');
        if (preview) { preview.src = ''; preview.classList.add('hidden'); }
        if (placeholder) placeholder.classList.remove('hidden');
        if (label) label.textContent = 'CHOOSE PHOTO';
        
        // Re-render view
        this.handleRouting();
      } catch (error) {
        console.error('Error adding bike:', error);
        alert('Failed to register new bike.');
      }
    });
  }

  handleRouting() {
    let hash = window.location.hash || '#/';
    let path = hash.replace(/^#/, '');

    // Default route
    let viewKey = this.routes[path] || 'landing';

    // Session authorization check: redirect protected views if window.currentRiderId is falsy
    if (!window.currentRiderId && viewKey !== 'landing' && viewKey !== 'auth') {
      window.location.hash = '#/auth';
      return;
    }

    this.render(viewKey);
    this.updateNavigationUI(viewKey);
    this.initializePageScripts(viewKey);
  }

  render(viewKey) {
    const appViewport = document.getElementById('app-viewport');
    if (appViewport) {
      appViewport.innerHTML = views[viewKey] || '<p class="p-8">Page Not Found</p>';
      
      // Trigger smooth high-tech view fade-in transition
      appViewport.classList.remove('view-transition-fade');
      void appViewport.offsetWidth; // Reflow to restart keyframe animation
      appViewport.classList.add('view-transition-fade');
    }

    // Update header profile picture dynamically from database
    (async () => {
      try {
        const riderId = window.currentRiderId || 'rider-alex';
        const rider = await ApiClient.riders.getById(riderId);
        if (rider && rider.profile_pic) {
          const headerProfilePic = document.getElementById('header-profile-pic');
          if (headerProfilePic) {
            headerProfilePic.src = rider.profile_pic;
            headerProfilePic.alt = rider.name || 'Profile Picture';
          }
        }
      } catch (err) {
        console.error('Error loading header profile picture:', err);
      }
    })();

    // Update header badge dynamically if activeTrip exists
    const badge = document.getElementById('header-trip-badge');
    if (badge && window.activeTrip) {
      badge.textContent = `TRIP: ${window.activeTrip.code}`;
      badge.classList.remove('hidden');
    }

    // Overwrite dashboard elements dynamically if activeTrip state is set
    if (viewKey === 'dashboard' && window.activeTrip && appViewport) {
      const titleEl = document.getElementById('dashboard-trip-title');
      if (titleEl) titleEl.textContent = window.activeTrip.name;
      
      const routeEl = document.getElementById('dashboard-trip-route');
      if (routeEl) routeEl.textContent = window.activeTrip.location || 'Milan → Stelvio Pass';
      
      const daysEl = document.getElementById('countdown-days');
      const hoursEl = document.getElementById('countdown-hours');
      const minsEl = document.getElementById('countdown-minutes');
      const secsEl = document.getElementById('countdown-seconds');

      const dateVal = window.activeTrip.date || '2026-06-15';
      const timeVal = window.activeTrip.time || '08:00';
      const targetDate = new Date(`${dateVal}T${timeVal}`);
      const now = new Date();
      const diffMs = targetDate.getTime() - now.getTime();

      let days = 0, hours = 0, mins = 0, secs = 0;
      if (diffMs > 0) {
        const diffSecs = Math.floor(diffMs / 1000);
        secs = diffSecs % 60;
        mins = Math.floor(diffSecs / 60) % 60;
        hours = Math.floor(diffSecs / 3600) % 24;
        days = Math.floor(diffSecs / 86400);
      }
      if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
      if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
      if (minsEl) minsEl.textContent = mins.toString().padStart(2, '0');
      if (secsEl) secsEl.textContent = secs.toString().padStart(2, '0');

      const distanceEl = document.getElementById('dashboard-trip-distance');
      if (distanceEl) {
        const targetDist = parseInt(window.activeTrip.distance) || 0;
        window.animateValue(distanceEl, 0, targetDist, 1000);
      }

      const fleetEl = document.getElementById('dashboard-trip-fleet');
      if (fleetEl) {
        fleetEl.textContent = (window.activeTrip.fleet || 0) + ' RIDERS';
      }

      const datetimeEl = document.getElementById('dashboard-trip-datetime');
      if (datetimeEl) {
        const dVal = window.activeTrip.date || '2026-06-15';
        const tVal = window.activeTrip.time || '08:00';
        datetimeEl.textContent = `${dVal} · ${tVal}`;
      }

      const stayEl = document.getElementById('dashboard-trip-stay');
      if (stayEl) {
        stayEl.textContent = window.activeTrip.stay || 'Grand Hotel Stelvio';
      }

      // Check status of active trip and adjust UI states
      const statusBadge = document.getElementById('dashboard-active-status');
      const statusDot = document.getElementById('dashboard-active-status-dot');
      const startBtn = document.getElementById('dashboard-btn-start');
      const completeBtn = document.getElementById('dashboard-btn-complete');

      if (window.activeTrip.status === 'Completed') {
        if (statusBadge) statusBadge.textContent = 'Completed';
        if (statusDot) {
          statusDot.className = 'w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]';
          statusDot.classList.remove('animate-pulse');
        }
        if (startBtn) startBtn.classList.add('hidden');
        if (completeBtn) {
          completeBtn.outerHTML = `<span class="bg-green-500/20 text-green-500 border border-green-500/30 px-4 py-1.5 rounded-full text-[10px] font-label-caps font-bold">MISSION ACCOMPLISHED</span>`;
        }
      } else {
        if (statusBadge) statusBadge.textContent = window.activeTrip.status || 'Pre-Flight';
        if (statusDot) {
          if (window.activeTrip.status === 'Active') {
            statusDot.className = 'w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse';
          } else {
            statusDot.className = 'w-2 h-2 rounded-full bg-white shadow-[0_0_8px_white] animate-pulse';
          }
        }
        if (startBtn) startBtn.classList.remove('hidden');
        if (completeBtn) {
          completeBtn.classList.remove('hidden');
        }
      }

      const budgetEl = document.getElementById('dashboard-trip-budget');
      if (budgetEl && window.activeTrip.budget !== undefined) {
        const targetBudget = parseFloat(window.activeTrip.budget) || 0;
        window.animateValue(budgetEl, 0, targetBudget, 1000);
      }

      // Fetch and render upcoming trip closest in date (excluding current active trip)
      (async () => {
        try {
          const trips = await ApiClient.trips.getAll();
          const activeId = window.activeTrip ? window.activeTrip.id : null;
          const upcoming = trips
            .filter(t => t.id !== activeId && t.status !== 'Completed')
            .map(t => {
              const dateStr = t.date || (t.created_at ? t.created_at.split('T')[0] : '2026-06-15');
              const timeStr = t.time || `${t.hours || '12'}:${t.mins || '00'}`;
              return { ...t, parsedDate: new Date(`${dateStr}T${timeStr}`), dateStr, timeStr };
            })
            .sort((a, b) => a.parsedDate - b.parsedDate); // Sort ascending (closest date first)

          const upcomingCard = document.getElementById('dashboard-upcoming-trip-card');
          if (upcomingCard) {
            if (upcoming.length > 0) {
              const nextTrip = upcoming[0];
              upcomingCard.classList.remove('hidden');

              const nameEl = document.getElementById('upcoming-trip-name');
              const routeEl = document.getElementById('upcoming-trip-route');
              const statusEl = document.getElementById('upcoming-trip-status');
              const dateEl = document.getElementById('upcoming-trip-date');
              const timeEl = document.getElementById('upcoming-trip-time');
              const budgetEl = document.getElementById('upcoming-trip-budget');
              const activateBtn = document.getElementById('upcoming-trip-activate-btn');

              if (nameEl) nameEl.textContent = nextTrip.name;
              if (routeEl) {
                routeEl.textContent = nextTrip.name.includes('Alpine') ? 'Milan to Stelvio Pass' :
                                      nextTrip.name.includes('Coastal') ? 'Amalfi Coast Route' :
                                      nextTrip.name.includes('Desert') ? 'Sahara Route' : 'Milan to Stelvio Pass';
              }
              if (statusEl) {
                statusEl.textContent = nextTrip.status;
                statusEl.className = `px-2 py-0.5 rounded text-[8px] font-label-caps ${
                  nextTrip.status === 'Active' ? 'bg-red-500/20 text-red-500 border border-red-500/30 animate-pulse' :
                  nextTrip.status === 'Pre-Flight' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' :
                  'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                }`;
              }
              if (dateEl) dateEl.textContent = nextTrip.dateStr;
              if (timeEl) timeEl.textContent = nextTrip.timeStr;
              if (budgetEl) {
                try {
                  const bVal = await ApiClient.budget.get(nextTrip.id);
                  const total = bVal ? parseFloat(bVal.total_budget) : (parseFloat(nextTrip.budget) || 50000);
                  budgetEl.textContent = `₹${total.toLocaleString('en-IN')}`;
                } catch (e) {
                  budgetEl.textContent = `₹${(nextTrip.budget || 50000).toLocaleString('en-IN')}`;
                }
              }

              if (activateBtn) {
                // Remove old event listener and add new one
                const newBtn = activateBtn.cloneNode(true);
                activateBtn.parentNode.replaceChild(newBtn, activateBtn);
                newBtn.addEventListener('click', async () => {
                  newBtn.textContent = 'SYNCING...';
                  newBtn.disabled = true;
                  try {
                    const budgetData = await ApiClient.budget.get(nextTrip.id);
                    window.activeTrip = {
                      id: nextTrip.id,
                      name: nextTrip.name,
                      location: nextTrip.name.includes('Alpine') ? 'Milan to Stelvio Pass' :
                                nextTrip.name.includes('Coastal') ? 'Amalfi Coast Route' :
                                nextTrip.name.includes('Desert') ? 'Sahara Route' : 'Milan to Stelvio Pass',
                      distance: parseInt(nextTrip.distance) || 850,
                      fleet: parseInt(nextTrip.riders) || 5,
                      altitude: parseInt(nextTrip.altitude) || 2800,
                      days: parseInt(nextTrip.days) || 1,
                      budget: nextTrip.budget !== undefined && nextTrip.budget !== null ? parseFloat(nextTrip.budget) : (budgetData ? parseFloat(budgetData.total_budget) : 50000),
                      date: nextTrip.dateStr,
                      time: nextTrip.timeStr,
                      code: nextTrip.id.substring(0, 7).toUpperCase(),
                      stay: nextTrip.stay || 'Grand Hotel Stelvio',
                      status: nextTrip.status
                    };
                    localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));

                    // Load database team members and pit stops
                    try {
                      const members = await ApiClient.team.getByTrip(nextTrip.id);
                      window.activeTripMembers = (members && members.length) ? members.map(m => ({ name: m.name, bike: m.bike || 'BMW R1250GS' })) : [];
                      localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
                    } catch (e) {}

                    try {
                      const stops = await ApiClient.pitStops.getByTrip(nextTrip.id);
                      window.activeTripStops = (stops && stops.length) ? stops.map(s => ({ name: s.name, time: '10:30 AM', distance: '15.2 KM', desc: s.review })) : [];
                      localStorage.setItem('activeTripStops', JSON.stringify(window.activeTripStops));
                    } catch (e) {}

                    window.showToast(`Active expedition switched to: ${nextTrip.name}`, 'success');
                    this.handleRouting();
                  } catch (err) {
                    console.error('Failed to switch active trip from widget:', err);
                    window.showToast('Connection error. Failed to select active trip.', 'error');
                    newBtn.textContent = 'ACTIVATE EXPEDITION';
                    newBtn.disabled = false;
                  }
                });
              }
            } else {
              upcomingCard.classList.add('hidden');
            }
          }
        } catch (err) {
          console.error('Error loading upcoming trip widget:', err);
        }
      })();

      // Fetch dynamic stats, profile and bike info from database APIs
      (async () => {
        const riderId = window.currentRiderId || 'rider-alex';
        const tripId = window.activeTrip.id || 'trans-alpine';

        // 1. Fetch & update Trip Budget from API
        try {
          const budgetData = await ApiClient.budget.get(tripId);
          const budgetEl = document.getElementById('dashboard-trip-budget');
          if (budgetEl && budgetData) {
            const targetBudget = parseFloat(budgetData.total_budget);
            window.animateValue(budgetEl, 0, targetBudget, 1000);
          }
        } catch (err) {
          console.error('Error loading trip budget on dashboard:', err);
        }

        // 2. Fetch & update Ride Machine info from API
        try {
          const bikes = await ApiClient.bikes.getByOwner(riderId);
          const primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
          
          if (primaryBike) {
            const bikeNameEl = document.getElementById('dashboard-bike-name');
            if (bikeNameEl) bikeNameEl.textContent = `${primaryBike.brand || ''} ${primaryBike.model || ''}`;

            const odometerEl = document.getElementById('dashboard-bike-odometer');
            if (odometerEl) {
              const targetOdo = primaryBike.odometer || 0;
              window.animateValue(odometerEl, 0, targetOdo, 1000);
            }

            const bikeImgEl = document.getElementById('dashboard-bike-img');
            if (bikeImgEl && primaryBike.photo) {
              bikeImgEl.src = primaryBike.photo;
              bikeImgEl.alt = `${primaryBike.brand || ''} ${primaryBike.model || ''}`;
            }

            const tagsContainer = document.getElementById('dashboard-bike-tags');
            if (tagsContainer) {
              tagsContainer.innerHTML = '';
              const ccSpan = document.createElement('span');
              ccSpan.className = 'bg-surface-container-high px-3 py-1 rounded-full font-label-caps text-[10px] border border-outline-variant/20';
              ccSpan.textContent = primaryBike.cc || 'N/A';
              tagsContainer.appendChild(ccSpan);

              const pkgSpan = document.createElement('span');
              pkgSpan.className = 'bg-surface-container-high px-3 py-1 rounded-full font-label-caps text-[10px] border border-outline-variant/20';
              pkgSpan.textContent = primaryBike.package || 'N/A';
              tagsContainer.appendChild(pkgSpan);

              const modeSpan = document.createElement('span');
              modeSpan.className = 'bg-surface-container-high px-3 py-1 rounded-full font-label-caps text-[10px] border border-outline-variant/20';
              modeSpan.textContent = (primaryBike.mode || 'N/A').toUpperCase();
              tagsContainer.appendChild(modeSpan);
            }
          }
        } catch (err) {
          console.error('Error loading primary bike on dashboard:', err);
        }

        // 3. Fetch & update Operator Profile info from API
        try {
          const rider = await ApiClient.riders.getById(riderId);
          if (rider) {
            const nameEl = document.getElementById('dashboard-profile-name');
            if (nameEl) nameEl.textContent = rider.name || '';

            const tierEl = document.getElementById('dashboard-profile-tier');
            if (tierEl) tierEl.textContent = `Alpha Rider · ${rider.tier || 'PRO'}`;

            const locationEl = document.getElementById('dashboard-profile-location');
            if (locationEl) {
              locationEl.innerHTML = '';
              const locIcon = document.createElement('span');
              locIcon.className = 'material-symbols-outlined text-sm text-outline';
              locIcon.textContent = 'location_on';
              locationEl.appendChild(locIcon);
              
              const locText = document.createElement('span');
              locText.textContent = rider.location || 'Stelvio Pass, Italy';
              locationEl.appendChild(locText);
            }

            const aboutEl = document.getElementById('dashboard-profile-aboutme');
            if (aboutEl) aboutEl.textContent = rider.aboutme || '';

            const profilePicEl = document.getElementById('dashboard-profile-pic');
            if (profilePicEl && rider.profile_pic) {
              profilePicEl.src = rider.profile_pic;
              profilePicEl.alt = rider.name || 'Profile Picture';
            }
          }
        } catch (err) {
          console.error('Error loading profile on dashboard:', err);
        }
      })();
    }
    // Dynamic Team page rendering
    if (viewKey === 'team' && window.activeTripMembers && appViewport) {
      // 1. Populate Metrics card in the comms sidebar
      const tripNameEl = document.getElementById('comms-active-trip-name');
      const tripCodeEl = document.getElementById('comms-active-trip-code');
      const tripCountEl = document.getElementById('comms-active-trip-count');
      
      if (tripNameEl && window.activeTrip) {
        tripNameEl.textContent = window.activeTrip.name;
      }
      if (tripCodeEl && window.activeTrip) {
        tripCodeEl.textContent = `#${window.activeTrip.code || window.activeTrip.id.substring(0,7).toUpperCase()}`;
      }
      if (tripCountEl) {
        tripCountEl.textContent = `${window.activeTripMembers.length} ACTIVE`;
      }

      // 2. Populate Operators/DM list in Comms Sidebar
      const operatorsList = document.getElementById('comms-operators-list');
      if (operatorsList) {
        operatorsList.innerHTML = window.activeTripMembers.map(member => {
          return `
            <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 cursor-pointer text-on-surface-variant hover:text-primary transition-all text-xs font-label-caps">
              <span class="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
              <span class="font-bold">${member.name.toUpperCase()}</span>
              <span class="text-[8px] text-outline/50 ml-auto font-body-md">${member.bike}</span>
            </div>
          `;
        }).join('');
      }

      // 3. Render secure chat messages inside the console
      const renderCommsMessages = () => {
        const messagesEl = document.getElementById('comms-chat-messages');
        if (!messagesEl) return;
        
        let chats = [];
        try {
          const saved = localStorage.getItem('activeTripChats');
          if (saved) chats = JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }

        if (chats.length === 0) {
          chats = [
            { sender: 'Marcus Vane', message: 'Signal is strong at the pass. Fleet status is green.', time: '09:12' },
            { sender: 'Jaxson Thorne', message: 'Awaiting route confirmation. All machines nominal.', time: '09:15' }
          ];
          localStorage.setItem('activeTripChats', JSON.stringify(chats));
        }

        messagesEl.innerHTML = chats.map(c => {
          const isSelf = c.sender === 'Alex Thorne' || c.sender === 'YOU';
          const senderColor = isSelf ? 'text-primary' : 'text-secondary';
          const alignClass = isSelf ? 'text-right ml-auto bg-primary/10 border-primary/20' : 'text-left mr-auto bg-surface-container/50 border-white/5';
          
          return `
            <div class="p-3 rounded-lg border max-w-[85%] ${alignClass}">
              <div class="flex items-center justify-between gap-4 mb-1">
                <span class="font-label-caps text-[8px] font-bold ${senderColor}">${isSelf ? 'YOU' : c.sender.toUpperCase()}</span>
                <span class="font-label-caps text-[7px] text-outline/50">${c.time}</span>
              </div>
              <p class="font-body-md text-xs text-primary">${c.message}</p>
            </div>
          `;
        }).join('');
        messagesEl.scrollTop = messagesEl.scrollHeight;
      };

      renderCommsMessages();

      // 4. Wire Up Chat inputs
      const commsInput = document.getElementById('comms-chat-input');
      const commsSend = document.getElementById('comms-chat-send');
      if (commsSend && commsInput) {
        const sendMessage = () => {
          const text = commsInput.value.trim();
          if (!text) return;

          let chats = [];
          try {
            const saved = localStorage.getItem('activeTripChats');
            if (saved) chats = JSON.parse(saved);
          } catch (e) {}

          const now = new Date();
          const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

          chats.push({
            sender: 'Alex Thorne',
            message: text,
            time: timeStr
          });
          localStorage.setItem('activeTripChats', JSON.stringify(chats));
          commsInput.value = '';
          renderCommsMessages();
        };

        commsSend.addEventListener('click', sendMessage);
        commsInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') sendMessage();
        });
      }

      // 5. Populate original Passport details at the bottom of page
      const ridersContainer = document.getElementById('riders-grid-container');
      if (ridersContainer) {
        ridersContainer.innerHTML = '';
        window.activeTripMembers.forEach(member => {
          const card = document.createElement('div');
          card.className = 'glass-card rounded-xl p-6 chrome-border flex flex-col gap-6 relative transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]';
          
          const riderId = member.name === "Elena Rossi" ? "rider-elena" :
                          member.name === "Marcus Vane" ? "rider-marc" :
                          member.name === "Jaxson Thorne" ? "rider-jaxson" :
                          "";

          card.innerHTML = `
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 p-0.5">
                  <img class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRqQymdT5XlfCWa033spiJeE5If5vcPWo_05JrWtI03cVexlrjDD6hxr4vgopfxZ-1sbr6bM7VMFed_cNhasm1ErVtzD5_h5LXvEYxHcLnmQa2paGR39dds3nW0-tiNdvbnucP8H6PboZzuHmGHd2l5GMwwJ2OClh0LyCjM59VPruQlRx4lgV19T-GhSpJMl09srT1-6QH_BfkVZizu5bBwPQQEuF1MaZoEw3u-SFe59w8T1_pJ3ECEyHnznVzer-xGy-N8fOMB1EP"/>
                </div>
                <div>
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">${member.name}</h3>
                  <span class="font-label-caps text-[10px] text-on-surface-variant">MEMBER</span>
                </div>
              </div>
              <button class="bg-error/10 hover:bg-error/20 text-error font-label-caps text-[8px] px-2.5 py-1 rounded border border-error/20 remove-member-btn" data-name="${member.name}">
                REMOVE
              </button>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="font-label-caps text-label-caps text-on-surface-variant">Bike</span>
                <span class="font-body-md text-body-md text-primary">${member.bike}</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="font-label-caps text-label-caps text-on-surface-variant">Status</span>
                <span class="font-body-md text-body-md text-secondary">ACTIVE NOW</span>
              </div>
            </div>
            <div class="flex gap-2 mt-auto">
              <button class="flex-1 bg-surface-container-highest text-primary py-2 rounded-lg border border-white/10 font-label-caps text-label-caps hover:bg-surface-bright transition-colors uppercase tracking-widest text-[10px]" onclick="window.viewingRiderId='${riderId}'; window.location.hash='#/garage';">Profile</button>
              <button class="bg-surface-container-highest p-2 rounded-lg border border-white/10 hover:text-primary transition-colors" onclick="window.location.hash='#/rides'">
                <span class="material-symbols-outlined">location_on</span>
              </button>
            </div>
          `;
          ridersContainer.appendChild(card);
        });

        // Wire up remove member buttons in Connect page
        document.querySelectorAll('.remove-member-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const name = btn.getAttribute('data-name');
            if (!confirm(`Are you sure you want to remove ${name} from the active team?`)) return;
            try {
              window.activeTripMembers = window.activeTripMembers.filter(m => m.name !== name);
              localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));

              if (window.activeTrip) {
                window.activeTrip.fleet = Math.max(1, (window.activeTrip.fleet || 0) - 1);
                localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));

                await ApiClient.trips.update(window.activeTrip.id, {
                  name: window.activeTrip.name,
                  distance: window.activeTrip.distance + ' KM',
                  riders: window.activeTrip.fleet + ' RIDERS',
                  altitude: (window.activeTrip.altitude || 2800) + ' M',
                  days: window.activeTrip.days.toString().padStart(2, '0'),
                  hours: window.activeTrip.time ? window.activeTrip.time.split(':')[0] : '12',
                  mins: window.activeTrip.time ? window.activeTrip.time.split(':')[1] : '00',
                  status: window.activeTrip.status || 'Pre-Flight',
                  map_link: window.activeTrip.map_link || '',
                  date: window.activeTrip.date || null,
                  time: window.activeTrip.time || null,
                  stay: window.activeTrip.stay || null,
                  budget: window.activeTrip.budget !== undefined ? window.activeTrip.budget : null
                });
              }
              window.showToast(`${name} has been removed from the formation.`, 'success');
              this.handleRouting();
            } catch (e) {
              console.error(e);
              window.showToast('Failed to remove team member.', 'error');
            }
          });
        });
      }

      // 6. Wire up Invite/Add operator button
      const inviteBtn = document.getElementById('invite-rider-btn');
      if (inviteBtn) {
        inviteBtn.addEventListener('click', () => {
          document.getElementById('add-member-modal')?.classList.remove('hidden');
        });
      }
    }

    // Adjust visibility of global header and nav bar
    const appHeader = document.getElementById('app-header');
    const appNavbar = document.getElementById('app-navbar');

    if (viewKey === 'landing' || viewKey === 'auth') {
      if (appHeader) appHeader.classList.add('hidden');
      if (appNavbar) appNavbar.classList.add('hidden');
      document.body.className = "bg-background text-on-background antialiased overflow-x-hidden selection:bg-primary selection:text-on-primary carbon-texture";
    } else {
      if (appHeader) appHeader.classList.remove('hidden');
      if (appNavbar) appNavbar.classList.remove('hidden');
      document.body.className = "bg-background text-on-background antialiased overflow-x-hidden selection:bg-primary selection:text-on-primary carbon-texture";
    }

    const headerNetworksBtn = document.getElementById('header-networks-btn');
    if (headerNetworksBtn) {
      if (viewKey === 'rides') {
        headerNetworksBtn.classList.add('hidden');
      } else {
        headerNetworksBtn.classList.remove('hidden');
      }
    }

    // Update theme toggle icons to match active theme state
    if (window.updateToggleIcons) {
      window.updateToggleIcons();
    }

    const sloganTicker = document.getElementById('slogan-ticker');
    if (sloganTicker) {
      if (viewKey === 'team' || viewKey === 'vault' || viewKey === 'reviews') {
        sloganTicker.classList.remove('hidden');
      } else {
        sloganTicker.classList.add('hidden');
      }
    }

    // Toggle "CREATE TRIP" button visibility based on isJoined state
    const createBtn = document.getElementById('nav-btn-create');
    if (createBtn) {
      if (window.activeTrip && window.activeTrip.isJoined) {
        createBtn.classList.add('hidden');
      } else {
        createBtn.classList.remove('hidden');
      }
    }
  }

  updateNavigationUI(viewKey) {
    // Highlight the active nav item in bottom navbar
    document.querySelectorAll('.nav-item').forEach(btn => {
      const routeAttr = btn.getAttribute('data-route');
      if (routeAttr === viewKey) {
        btn.classList.add('text-primary', 'drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]');
        btn.classList.remove('text-on-surface-variant', 'opacity-60');
        const icon = btn.querySelector('.material-symbols-outlined');
        if (icon) icon.style.fontVariationSettings = "'FILL' 1";
      } else {
        btn.classList.remove('text-primary', 'drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]');
        btn.classList.add('text-on-surface-variant', 'opacity-60');
        const icon = btn.querySelector('.material-symbols-outlined');
        if (icon) icon.style.fontVariationSettings = "'FILL' 0";
      }

      // Conditional bottom navigation layout:
      let routesToHide = [];
      
      if (viewKey === 'dashboard') {
        routesToHide = ['vault', 'reviews', 'team'];
      } else if (viewKey === 'networks') {
        routesToHide = ['vault', 'reviews', 'team'];
      } else if (viewKey === 'team') {
        routesToHide = ['networks', 'passport', 'create-trip'];
      } else if (viewKey === 'rides') {
        routesToHide = ['networks', 'passport', 'create-trip'];
      } else {
        routesToHide = ['passport', 'create-trip'];
      }

      if (routesToHide.includes(routeAttr)) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
      }
    });
  }

  initializePageScripts(viewKey) {
    // Button scales on hold
    document.querySelectorAll('button').forEach(btn => {
      // Exclude settings and navigation bar buttons to prevent layout shifting
      if (btn.id === 'header-settings-btn' || btn.classList.contains('nav-item') || btn.closest('#app-header') || btn.closest('#app-navbar')) {
        return;
      }
      btn.addEventListener('mousedown', () => btn.classList.add('scale-95'));
      btn.addEventListener('mouseup', () => btn.classList.remove('scale-95'));
      btn.addEventListener('mouseleave', () => btn.classList.remove('scale-95'));
    });

    // Sub-tab interactions
    if (viewKey === 'auth') {
      this.initAuthScripts();
    } else if (viewKey === 'dashboard') {
      this.initDashboardScripts();
    } else if (viewKey === 'team') {
      this.initTeamScripts();
    } else if (viewKey === 'vault') {
      this.initVaultScripts();
    } else if (viewKey === 'garage') {
      this.initGarageScripts();
    } else if (viewKey === 'reviews') {
      this.initReviewsScripts();
    } else if (viewKey === 'rides') {
      this.initRidesScripts();
    } else if (viewKey === 'documents') {
      this.initDocumentsScripts();
    } else if (viewKey === 'settings') {
      this.initSettingsScripts();
    } else if (viewKey === 'networks') {
      this.initNetworksScripts();
    }
  }

  async initReviewsScripts() {
    // ---- Helpers ----
    const typeIcon = (type) => {
      const map = {
        'FUEL POINT': 'local_gas_station',
        'LODGING / SAFE-ZONE': 'hotel',
        'HOTEL / LODGING': 'hotel',
        'CAFE / TEA BREAK': 'local_cafe',
        'HAZARD ALERT': 'warning',
        'MECHANIC / SERVICE': 'build',
      };
      return map[type] || 'place';
    };

    const starsHtml = (rating) => {
      let html = '';
      for (let i = 1; i <= 5; i++) {
        html += `<span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' ${i <= rating ? 1 : 0};">star</span>`;
      }
      return html;
    };

    const timeAgo = (iso) => {
      const diff = Date.now() - new Date(iso).getTime();
      const mins = Math.floor(diff / 60000);
      if (mins < 60) return `${mins}m ago`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `${hrs}h ago`;
      return `${Math.floor(hrs / 24)}d ago`;
    };

    // ---- Render POI Cards ----
    const renderPois = (reports) => {
      const grid = document.getElementById('poi-reports-grid');
      if (!grid) return;

      if (!reports || reports.length === 0) {
        grid.innerHTML = `
          <div class="sm:col-span-2 text-center py-16 opacity-40">
            <span class="material-symbols-outlined text-5xl block mb-3">travel_explore</span>
            <p class="font-label-caps text-[11px]">NO INTEL LOGGED YET. BE THE FIRST TO TRANSMIT.</p>
          </div>`;
        return;
      }

      grid.innerHTML = reports.map(r => `
        <div class="glass-card rounded-xl overflow-hidden chrome-border flex flex-col group">
          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between mb-3">
                <div class="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span class="material-symbols-outlined text-primary text-[20px]">${typeIcon(r.type)}</span>
                </div>
                <span class="bg-surface-container font-label-caps text-[9px] text-outline px-2 py-0.5 rounded border border-white/5 ml-2">${r.type}</span>
              </div>
              <h3 class="font-headline-lg-mobile text-primary mb-1">${r.name}</h3>
              <div class="flex gap-0.5 text-primary mb-3">${starsHtml(r.rating || 0)}</div>
              <p class="font-body-md text-on-surface-variant text-xs mb-4 line-clamp-3">${r.notes || '—'}</p>
            </div>
            <div class="border-t border-white/5 pt-3 flex justify-between items-center">
              <span class="font-label-caps text-[9px] text-outline">${(r.reporter_name || 'UNKNOWN').toUpperCase()} · ${timeAgo(r.created_at)}</span>
              <div class="flex gap-2 items-center">
                ${r.location_link ? `<a class="text-primary hover:text-white font-label-caps text-[9px] flex items-center gap-0.5" href="${r.location_link}" target="_blank" rel="noopener"><span class="material-symbols-outlined text-[13px]">location_on</span>MAP</a>` : ''}
                <button class="text-error hover:opacity-70 font-label-caps text-[9px] opacity-0 group-hover:opacity-100 transition-opacity" data-poi-delete="${r.id}">DELETE</button>
              </div>
            </div>
          </div>
        </div>`
      ).join('');

      // Wire delete buttons
      grid.querySelectorAll('[data-poi-delete]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm('Delete this POI report?')) return;
          const id = btn.getAttribute('data-poi-delete');
          try {
            await fetch(`http://localhost:3000/api/poi-reports/${id}`, { method: 'DELETE' });
            loadPois();
          } catch (e) { console.error('Delete failed', e); }
        });
      });
    };

    // ---- Load POIs from backend ----
    const loadPois = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/poi-reports');
        const reports = await res.json();
        renderPois(reports);
      } catch (err) {
        console.error('Failed to load POI reports:', err);
        renderPois([]);
      }
    };

    await loadPois();

    // ---- Star Picker ----
    let selectedRating = 0;
    const updateStars = (val) => {
      document.querySelectorAll('.poi-star').forEach(btn => {
        const s = parseInt(btn.getAttribute('data-star'));
        if (s <= val) {
          btn.style.fontVariationSettings = "'FILL' 1";
          btn.classList.add('text-primary');
          btn.classList.remove('text-outline');
        } else {
          btn.style.fontVariationSettings = "'FILL' 0";
          btn.classList.remove('text-primary');
          btn.classList.add('text-outline');
        }
      });
    };

    document.querySelectorAll('.poi-star').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedRating = parseInt(btn.getAttribute('data-star'));
        const ratingInput = document.getElementById('poi-rating');
        if (ratingInput) ratingInput.value = selectedRating;
        updateStars(selectedRating);
      });
      btn.addEventListener('mouseenter', () => updateStars(parseInt(btn.getAttribute('data-star'))));
      btn.addEventListener('mouseleave', () => updateStars(selectedRating));
    });

    // ---- Form Submit ----
    const form = document.getElementById('poi-report-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('poi-name').value.trim();
        const type = document.getElementById('poi-type').value;
        const locationLink = document.getElementById('poi-location-link').value.trim();
        const rating = parseInt(document.getElementById('poi-rating').value) || 0;
        const notes = document.getElementById('poi-notes').value.trim();
        const riderId = window.currentRiderId || 'rider-alex';

        if (!name) return;

        const submitBtn = document.getElementById('poi-submit-btn');
        if (submitBtn) { submitBtn.textContent = 'Transmitting...'; submitBtn.disabled = true; }

        try {
          const res = await fetch('http://localhost:3000/api/poi-reports', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              id: 'poi-' + Math.random().toString(36).substr(2, 9),
              name,
              type,
              location_link: locationLink,
              notes,
              rating,
              reported_by: riderId
            })
          });

          if (!res.ok) throw new Error('API error');

          // Reset form
          form.reset();
          selectedRating = 0;
          updateStars(0);

          // Reload POI list
          await loadPois();
        } catch (err) {
          console.error('Failed to submit POI report:', err);
          alert('Failed to transmit intel. Check server connection.');
        } finally {
          if (submitBtn) { submitBtn.textContent = 'Transmit Intel'; submitBtn.disabled = false; }
        }
      });
    }
  }

  async initRidesScripts() {
    this.applyGlassTiltEffects();

    const riderId = window.currentRiderId || 'rider-alex';

    // ------------------------------------------------------------------------
    // EXPEDITION HUB: TABS SWITCHING
    // ------------------------------------------------------------------------
    const btnTeam = document.getElementById('ride-hub-btn-team');
    const btnChat = document.getElementById('ride-hub-btn-chat');
    const btnGallery = document.getElementById('ride-hub-btn-gallery');

    const viewTeam = document.getElementById('ride-hub-view-team');
    const viewChat = document.getElementById('ride-hub-view-chat');
    const viewGallery = document.getElementById('ride-hub-view-gallery');

    if (btnTeam && btnChat && btnGallery) {
      const tabs = [btnTeam, btnChat, btnGallery];
      const viewsList = [viewTeam, viewChat, viewGallery];

      const activateTab = (activeBtn, activeView) => {
        tabs.forEach(t => {
          t.className = 'flex-1 py-1.5 rounded-full font-label-caps text-[9px] font-bold transition-all text-on-surface-variant hover:text-primary';
        });
        viewsList.forEach(v => v?.classList.add('hidden'));

        activeBtn.className = 'flex-1 py-1.5 rounded-full font-label-caps text-[9px] font-bold transition-all bg-primary text-background';
        activeView?.classList.remove('hidden');
      };

      btnTeam.addEventListener('click', () => activateTab(btnTeam, viewTeam));
      btnChat.addEventListener('click', () => activateTab(btnChat, viewChat));
      btnGallery.addEventListener('click', () => activateTab(btnGallery, viewGallery));
    }

    // ------------------------------------------------------------------------
    // EXPEDITION HUB: FLEET TAB RENDERING & MEMBER REMOVAL
    // ------------------------------------------------------------------------
    const fleetContainer = document.getElementById('ride-fleet-container');
    const renderFleet = async () => {
      if (!fleetContainer) return;
      fleetContainer.innerHTML = '';

      // 1. Render Logged-in User (YOU) Card
      const userCard = document.createElement('div');
      userCard.className = 'glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 relative group';
      userCard.innerHTML = `
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full overflow-hidden border border-primary/20 p-0.5">
            <img id="ride-fleet-user-pic" class="w-full h-full object-cover rounded-full bg-white/5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzCZNBYEhYyKlyfM4BkMqtt-QWklMqzWkEGLaGB4-IvcS2T8GAc48br_zfL225c5cNySsQRFm7zE2iOuwmv3VT0vaJY1a61qxFjGi2wfiI8I_5TzFGgwOSe24MK_EvoD2lelyujVOJFj4ZZeot21XTDFuTX_WQhuQ4RAwrpzKy6yQFxr4HV6gLuvFUdmikZqDqYCB-fiZB2dD3pj2osWzsO7L410_wRmt7iY55Q0ck36gaxl7qfrwpZ2ATqHsl_DtIZC_axRxjpL7q"/>
          </div>
          <div>
            <h4 id="ride-fleet-user-name" class="font-headline-lg-mobile text-[12px] text-primary font-bold">ALEX THORNE (YOU)</h4>
            <p id="ride-fleet-user-tier" class="font-label-caps text-[8px] text-outline">ADVANCED</p>
          </div>
        </div>
        <div class="text-right flex items-center gap-2">
          <div>
            <p id="ride-fleet-user-speed" class="font-data-metric text-xs text-primary font-bold">0 KM/H</p>
            <p class="font-label-caps text-[8px] text-outline/50 uppercase">TELEMETRY</p>
          </div>
          <span id="ride-fleet-user-dot" class="w-1.5 h-1.5 rounded-full bg-outline"></span>
        </div>
      `;
      fleetContainer.appendChild(userCard);

      // Load user profile details dynamically
      try {
        const profile = await ApiClient.riders.getById(riderId);
        if (profile) {
          const userPic = document.getElementById('ride-fleet-user-pic');
          const userName = document.getElementById('ride-fleet-user-name');
          const userTier = document.getElementById('ride-fleet-user-tier');
          
          if (userPic && profile.profile_pic) userPic.src = profile.profile_pic;
          if (userName) userName.textContent = (profile.name || 'ALEX THORNE').toUpperCase() + ' (YOU)';
          if (userTier) userTier.textContent = (profile.tier || 'ADVANCED').toUpperCase();
        }
      } catch (err) {
        console.error('Failed to load user profile in fleet card:', err);
      }

      // 2. Render Active Formation Members
      const activeMembers = window.activeTripMembers || [];
      for (const member of activeMembers) {
        const memberCard = document.createElement('div');
        memberCard.className = 'glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 relative group';
        
        let profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzCZNBYEhYyKlyfM4BkMqtt-QWklMqzWkEGLaGB4-IvcS2T8GAc48br_zfL225c5cNySsQRFm7zE2iOuwmv3VT0vaJY1a61qxFjGi2wfiI8I_5TzFGgwOSe24MK_EvoD2lelyujVOJFj4ZZeot21XTDFuTX_WQhuQ4RAwrpzKy6yQFxr4HV6gLuvFUdmikZqDqYCB-fiZB2dD3pj2osWzsO7L410_wRmt7iY55Q0ck36gaxl7qfrwpZ2ATqHsl_DtIZC_axRxjpL7q';
        let memberRiderId = '';
        if (member.name === 'Marcus Vane') {
          profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWg3XvqYqvEdOd1TV6TfudO3O3Sa7ZeaWwK3nPDk3SUUfYFKvVtEbj8ZeGPTpapwdF9MrKLYvNjq5sGigv5tH20DiNiiW3DBA06Kd81TP8fBlsm4USMuzbkSLFNoigUBC5ihOuoSbbzIDVpiQCwE1U00Y_YxIEZBVyBbfLCWS6Z1ISvCoB9t7R2VcpW_u-LfeFcc71pedcAn58I9kq0BLcHRRzBj8e7H3dKluKcMpZoU4uAKzLpgldrgyATmTyyFrADptSvX1l5_QN';
          memberRiderId = 'rider-marc';
        } else if (member.name === 'Jaxson Thorne') {
          profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzE8K_M7a6a6MekLZzc-FD0c1Cd2BDLqvzqV4NQ4gFoQa7Xe5SHA7vda6o7Fzm-19-6-2t6kcDhLK4A_l25tzXDYvw0mQhq0PlBHwgMgqYCbl31diQN3eOnRxwUbWgd_MwfpDmdraes5DSOY70z6lLbQfyuGVhbxu1mGdoAbsl2qCoVgByQRmNKnd0K4gqK1UTyP4UWmBS-6rXSKrGABatvpa3kb-BWUqTjY4uOR9RCsJVbQU9qT7gCn8cTSUN2Y8Fsp6bz19oxi9j';
          memberRiderId = 'rider-jaxson';
        } else if (member.name === 'Elena Rossi') {
          profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRqQymdT5XlfCWa033spiJeE5If5vcPWo_05JrWtI03cVexlrjDD6hxr4vgopfxZ-1sbr6bM7VMFed_cNhasm1ErVtzD5_h5LXvEYxHcLnmQa2paGR39dds3nW0-tiNdvbnucP8H6PboZzuHmGHd2l5GMwwJ2OClh0LyCjM59VPruQlRx4lgV19T-GhSpJMl09srT1-6QH_BfkVZizu5bBwPQQEuF1MaZoEw3u-SFe59w8T1_pJ3ECEyHnznVzer-xGy-N8fOMB1EP';
          memberRiderId = 'rider-elena';
        } else {
          const lowerName = member.name.toLowerCase();
          if (lowerName.includes('sara')) {
            profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-1qdWJZnNO1eDt-QV1mtIGOShauClxrplMlO6dPEz5w3Qb-Od8EXZnMWu-Oltv_Fkeoz-i0DS75BNcE9kMlVA5wn3oKoccthbsn6dLj1H3500VO-jlTz1Qe4cnJevz8zrthRRmEtNakvxkyiE2FpBbQm2ozkAmEM1mA_n4VlVNZ6HubzL7JAhr25-PPUTADDUzflpXP8-mKhDU9plisdm50EDZie0JUCofOIO1wVvESUqWRZWxzqIZjaWhyYr3CRC0zAAZGHGjZ7E';
            memberRiderId = 'rider-sara';
          } else if (lowerName.includes('elias')) {
            profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjvvUvC5Jpoid5bngTBF5PIaGZinlYBMrkeWn8zibGcVLST8tN64tiWFh9J6n63DWAIdG_CJ4yGfXo-NYGK4wn8xbGCvzm77QbH4toOGdmODmxALFUIV1mgCOnd53ctKxMoCzsgwIQ6uLWzndfl9DnH9XbrYhtffKxToEM82TaCmG7LncGEcPvRKA5hQ9sKiDaOdBdktTDf7IFOF6SBYwHR-iW7Y3NEfpOmp-mlx7Zh6Q4ml5ia8BP4tPbh5tDQDHKWwRsIcvHhhzF';
            memberRiderId = 'rider-elias';
          } else {
            profilePic = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzCZNBYEhYyKlyfM4BkMqtt-QWklMqzWkEGLaGB4-IvcS2T8GAc48br_zfL225c5cNySsQRFm7zE2iOuwmv3VT0vaJY1a61qxFjGi2wfiI8I_5TzFGgwOSe24MK_EvoD2lelyujVOJFj4ZZeot21XTDFuTX_WQhuQ4RAwrpzKy6yQFxr4HV6gLuvFUdmikZqDqYCB-fiZB2dD3pj2osWzsO7L410_wRmt7iY55Q0ck36gaxl7qfrwpZ2ATqHsl_DtIZC_axRxjpL7q';
            memberRiderId = 'rider-' + member.name.replace(/\s+/g, '-').toLowerCase();
          }
        }

        memberCard.innerHTML = `
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full overflow-hidden border border-white/10 p-0.5">
              <img class="w-full h-full object-cover rounded-full bg-white/5" src="${profilePic}"/>
            </div>
            <div>
              <h4 class="font-headline-lg-mobile text-[12px] text-primary font-bold">${member.name.toUpperCase()}</h4>
              <p class="font-label-caps text-[8px] text-outline">${member.bike.toUpperCase()}</p>
            </div>
          </div>
          <div class="text-right flex items-center gap-3">
            <div class="group-hover:hidden flex items-center gap-2">
              <div>
                <p class="font-data-metric text-xs text-primary font-bold">Active</p>
                <p class="font-label-caps text-[8px] text-outline/50 uppercase">STATUS</p>
              </div>
              <span class="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_6px_#22c55e]"></span>
            </div>
            <button class="remove-fleet-btn hidden group-hover:block bg-error/10 hover:bg-error/20 text-error font-label-caps text-[8px] px-3 py-1.5 rounded border border-error/20 transition-all uppercase tracking-wider font-bold" data-name="${member.name}" data-id="${memberRiderId}">
              Remove
            </button>
          </div>
        `;
        
        fleetContainer.appendChild(memberCard);
      }

      // Wire remove buttons
      fleetContainer.querySelectorAll('.remove-fleet-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          const name = btn.getAttribute('data-name');
          const id = btn.getAttribute('data-id');
          if (!confirm(`Are you sure you want to remove ${name} from the active team?`)) return;

          try {
            // Remove locally
            window.activeTripMembers = window.activeTripMembers.filter(m => m.name !== name);
            localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));

            // Decrement active trip fleet size
            if (window.activeTrip) {
              window.activeTrip.fleet = Math.max(1, (window.activeTrip.fleet || 0) - 1);
              localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));

              // Save update on server
              await ApiClient.trips.update(window.activeTrip.id, {
                name: window.activeTrip.name,
                distance: window.activeTrip.distance + ' KM',
                riders: window.activeTrip.fleet + ' RIDERS',
                altitude: (window.activeTrip.altitude || 2800) + ' M',
                days: window.activeTrip.days.toString().padStart(2, '0'),
                hours: window.activeTrip.time ? window.activeTrip.time.split(':')[0] : '12',
                mins: window.activeTrip.time ? window.activeTrip.time.split(':')[1] : '00',
                status: window.activeTrip.status || 'Pre-Flight',
                map_link: window.activeTrip.map_link || '',
                date: window.activeTrip.date || null,
                time: window.activeTrip.time || null,
                stay: window.activeTrip.stay || null,
                budget: window.activeTrip.budget !== undefined ? window.activeTrip.budget : null
              });
            }

            // Remove from database team members table
            const tripId = window.activeTrip?.id || 'trans-alpine';
            if (id) {
              await ApiClient.team.removeMember(tripId, id);
            }

            alert(`${name} has been removed from the formation.`);
            this.handleRouting();
          } catch (err) {
            console.error('Failed to remove team member:', err);
            alert('Failed to remove team member. Check connection.');
          }
        });
      });
    };

    // Render fleet initially
    await renderFleet();

    // Bind add member modal click
    const addMemberBtn = document.getElementById('ride-hub-add-member');
    if (addMemberBtn) {
      addMemberBtn.addEventListener('click', () => {
        document.getElementById('add-member-modal')?.classList.remove('hidden');
      });
    }

    // ------------------------------------------------------------------------
    // EXPEDITION HUB: ENCRYPTED COMMS GROUP CHAT
    // ------------------------------------------------------------------------
    const chatInput = document.getElementById('ride-chat-input');
    const chatSend = document.getElementById('ride-chat-send');
    const chatMessagesContainer = document.getElementById('ride-chat-messages');

    const renderChatMessages = () => {
      if (!chatMessagesContainer) return;
      
      let chats = [];
      try {
        const savedChatsStr = localStorage.getItem('activeTripChats');
        if (savedChatsStr) {
          chats = JSON.parse(savedChatsStr);
        }
      } catch (e) {
        console.error('Error reading chats from localStorage:', e);
      }

      if (chats.length === 0) {
        chats = [
          { sender: 'Marcus Vane', message: 'Signal is strong at the pass. Fleet status is green.', time: '09:12' },
          { sender: 'Jaxson Thorne', message: 'Awaiting route confirmation. All machines nominal.', time: '09:15' }
        ];
        localStorage.setItem('activeTripChats', JSON.stringify(chats));
      }

      chatMessagesContainer.innerHTML = chats.map(c => {
        const isSelf = c.sender === 'Alex Thorne' || c.sender === 'YOU';
        const senderColor = isSelf ? 'text-primary' : 'text-secondary';
        const alignClass = isSelf ? 'text-right ml-auto bg-primary/10 border-primary/20' : 'text-left mr-auto bg-surface-container/50 border-white/5';
        
        return `
          <div class="p-3 rounded-lg border max-w-[85%] ${alignClass}">
            <div class="flex items-center justify-between gap-4 mb-1">
              <span class="font-label-caps text-[8px] font-bold ${senderColor}">${isSelf ? 'YOU' : c.sender.toUpperCase()}</span>
              <span class="font-label-caps text-[7px] text-outline/50">${c.time}</span>
            </div>
            <p class="font-body-md text-xs text-primary">${c.message}</p>
          </div>
        `;
      }).join('');
      
      chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    };

    renderChatMessages();

    const sendChatMessage = () => {
      if (!chatInput) return;
      const messageText = chatInput.value.trim();
      if (!messageText) return;

      let chats = [];
      try {
        const savedChatsStr = localStorage.getItem('activeTripChats');
        if (savedChatsStr) {
          chats = JSON.parse(savedChatsStr);
        }
      } catch (e) {}

      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

      chats.push({
        sender: 'Alex Thorne',
        message: messageText,
        time: timeStr
      });

      localStorage.setItem('activeTripChats', JSON.stringify(chats));
      chatInput.value = '';
      renderChatMessages();
    };

    chatSend?.addEventListener('click', sendChatMessage);
    chatInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });

    // ------------------------------------------------------------------------
    // EXPEDITION HUB: TRIP CAPTURES GALLERY
    // ------------------------------------------------------------------------
    const galleryUpload = document.getElementById('ride-gallery-upload');
    const galleryGrid = document.getElementById('ride-gallery-grid');
    const lightbox = document.getElementById('ride-gallery-lightbox');
    const lightboxImg = document.getElementById('ride-gallery-lightbox-img');
    const lightboxTitle = document.getElementById('ride-gallery-lightbox-title');
    const lightboxClose = document.getElementById('ride-gallery-lightbox-close');

    const renderGallery = () => {
      if (!galleryGrid) return;

      let photos = [];
      try {
        const savedPhotosStr = localStorage.getItem('activeTripPhotos');
        if (savedPhotosStr) {
          photos = JSON.parse(savedPhotosStr);
        }
      } catch (e) {
        console.error('Error reading photos from localStorage:', e);
      }

      if (photos.length === 0) {
        photos = [
          { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39', title: 'Flight Deck Config' },
          { url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87', title: 'Mountain Pass Ascent' },
          { url: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838', title: 'Summit High Halt' }
        ];
        localStorage.setItem('activeTripPhotos', JSON.stringify(photos));
      }

      galleryGrid.innerHTML = photos.map((p, idx) => `
        <div class="aspect-square rounded-lg overflow-hidden border border-white/10 bg-black relative group cursor-pointer hover:border-primary transition-all" data-idx="${idx}">
          <img class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" src="${p.url}" alt="${p.title}"/>
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
            <span class="font-label-caps text-[7px] text-primary truncate w-full">${p.title}</span>
          </div>
        </div>
      `).join('');

      galleryGrid.querySelectorAll('[data-idx]').forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
          const idx = parseInt(thumbnail.getAttribute('data-idx'));
          const p = photos[idx];
          if (p && lightbox && lightboxImg) {
            lightboxImg.src = p.url;
            if (lightboxTitle) lightboxTitle.textContent = p.title;
            lightbox.classList.remove('hidden');
          }
        });
      });
    };

    renderGallery();

    galleryUpload?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert('Image file must be under 5 MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const base64Data = ev.target.result;
        
        let photos = [];
        try {
          const savedPhotosStr = localStorage.getItem('activeTripPhotos');
          if (savedPhotosStr) {
            photos = JSON.parse(savedPhotosStr);
          }
        } catch (err) {}

        photos.unshift({
          url: base64Data,
          title: file.name.split('.')[0].toUpperCase()
        });

        localStorage.setItem('activeTripPhotos', JSON.stringify(photos));
        renderGallery();
      };
      reader.readAsDataURL(file);
    });

    const closeLightboxModal = () => {
      lightbox?.classList.add('hidden');
      if (lightboxImg) lightboxImg.src = '';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightboxModal);
    }
    if (lightbox) {
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightboxModal();
      });
    }

    // Render dynamic stops
    const timelineContainer = document.getElementById('ride-timeline-container');
    if (timelineContainer) {
      timelineContainer.innerHTML = '<div class="absolute left-[11px] top-2 bottom-2 w-[1px] bg-white/20"></div>';
      
      if (window.activeTripStops && window.activeTripStops.length > 0) {
        window.activeTripStops.forEach((stop, index) => {
          const stopEl = document.createElement('div');
          const isFirst = index === 0;
          stopEl.className = `relative flex items-start gap-4 ${isFirst ? 'group' : 'opacity-60'}`;
          
          const circleHtml = isFirst
            ? `<div class="w-6 h-6 rounded-full bg-surface-container-high border-2 border-primary z-10 flex items-center justify-center"><div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div></div>`
            : `<div class="w-6 h-6 rounded-full bg-surface-container-high border border-white/30 z-10"></div>`;
            
          const distHtml = stop.distance ? `<div class="mt-2 flex gap-2"><span class="bg-surface-variant text-[9px] px-2 py-0.5 rounded text-secondary font-label-caps border border-white/5">${stop.distance}</span></div>` : '';
          
          stopEl.innerHTML = `
            ${circleHtml}
            <div>
              <p class="font-label-caps text-label-caps text-on-surface-variant">${stop.time || 'TBD'}</p>
              <p class="font-headline-lg-mobile text-primary mt-1 text-sm font-bold">${stop.name}</p>
              <p class="text-on-surface-variant text-xs">${stop.desc || 'No additional details provided.'}</p>
              ${distHtml}
            </div>
          `;
          timelineContainer.appendChild(stopEl);
        });
      } else {
        const noStopsEl = document.createElement('div');
        noStopsEl.className = 'relative flex items-start gap-4 opacity-60 mt-4';
        noStopsEl.innerHTML = `
          <div class="w-6 h-6 rounded-full bg-surface-container-high border border-white/30 z-10"></div>
          <div>
            <p class="font-headline-lg-mobile text-primary mt-1 text-sm font-bold">Destination Set</p>
            <p class="text-on-surface-variant text-xs">No intermediate stops recorded for this expedition.</p>
          </div>
        `;
        timelineContainer.appendChild(noStopsEl);
      }
    }

    // Elements
    const bikeImg = document.getElementById('ride-bike-img');
    const bikeName = document.getElementById('ride-bike-name');
    const bikeModelYear = document.getElementById('ride-bike-model-year');
    const odometerEl = document.getElementById('ride-metric-odometer');
    const activeModeLabel = document.getElementById('ride-active-mode-label');

    const expName = document.getElementById('ride-expedition-name');
    const expRoute = document.getElementById('ride-expedition-route');
    const expCode = document.getElementById('ride-expedition-code');
    const expDist = document.getElementById('ride-expedition-dist');
    const destDistEl = document.getElementById('ride-metric-destination-dist');
    const nextStopDistEl = document.getElementById('ride-metric-next-stop-dist');

    const localClock = document.getElementById('ride-local-clock');
    const durationText = document.getElementById('ride-duration-text');
    
    const speedEl = document.getElementById('ride-metric-speed');
    const rpmEl = document.getElementById('ride-metric-rpm');
    const tempEl = document.getElementById('ride-metric-temp');
    const psiEl = document.getElementById('ride-metric-psi');
    const rangeEl = document.getElementById('ride-metric-range');
    const elevationEl = document.getElementById('ride-metric-elevation');

    const teleToggle = document.getElementById('ride-telemetry-toggle');
    const streamDot = document.getElementById('ride-stream-dot');
    const statusBadge = document.getElementById('ride-status-badge');

    // Local Clock
    const updateLocalClock = () => {
      if (localClock) {
        const now = new Date();
        localClock.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
      }
    };
    updateLocalClock();
    const clockInterval = setInterval(updateLocalClock, 1000);

    // Duration formatting helper
    const formatDuration = (secs) => {
      const h = Math.floor(secs / 3600).toString().padStart(2, '0');
      const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
      const s = Math.floor(secs % 60).toString().padStart(2, '0');
      return `${h}:${m}:${s}`;
    };

    window.rideDurationSeconds = window.rideDurationSeconds || 0;
    if (durationText) {
      durationText.textContent = formatDuration(window.rideDurationSeconds);
    }

    // Dynamically Load Flight Deck Trip
    const loadFlightDeckTrip = async () => {
      try {
        const trips = await ApiClient.trips.getAll();
        let tripToShow = null;
        
        // 1. Try to load the explicitly set activeTrip from dashboard
        if (window.activeTrip && window.activeTrip.name) {
          // Check if it exists in DB to get any updated fields, but use activeTrip as base
          const dbTrip = trips.find(t => t.id === window.activeTrip.id);
          if (dbTrip) {
            tripToShow = dbTrip;
          } else {
            // Use activeTrip directly (handles newly created trips that might not be synced yet)
            tripToShow = { ...window.activeTrip };
            // Adapt fields to match what the Ride view expects if they differ
            if (!tripToShow.time && window.activeTrip.time) {
              tripToShow.time = window.activeTrip.time;
            }
          }
        }
        
        // 2. Fallback to any trip marked 'Active' in DB
        if (!tripToShow) {
          tripToShow = trips.find(t => t.status === 'Active');
        }
        
        // 3. Fallback to the closest upcoming trip
        if (!tripToShow) {
          const upcoming = trips.filter(t => t.status !== 'Completed').map(t => {
            const dateStr = t.date || (t.created_at ? t.created_at.split('T')[0] : '2026-06-15');
            const timeStr = t.time || (t.hours ? `${t.hours}:${t.mins || '00'}` : '12:00');
            return { ...t, parsedDate: new Date(`${dateStr}T${timeStr}`) };
          }).sort((a, b) => a.parsedDate - b.parsedDate);
          
          if (upcoming.length > 0) {
            tripToShow = upcoming[0];
          }
        }
        
        if (tripToShow) {
          const topTripName = document.getElementById('ride-top-trip-name');
          if (topTripName) topTripName.textContent = tripToShow.name;
          if (expName) expName.textContent = tripToShow.name;
          if (expRoute) expRoute.textContent = tripToShow.location || 'Milan → Stelvio Pass';
          if (expCode) expCode.textContent = tripToShow.code;
          if (expDist) expDist.textContent = (tripToShow.distance || 0).toLocaleString() + ' KM';
          if (destDistEl) destDistEl.textContent = (tripToShow.distance || 0).toLocaleString();
          
          const expDate = document.getElementById('ride-expedition-date');
          const expTime = document.getElementById('ride-expedition-time');
          const expBudget = document.getElementById('ride-expedition-budget');
          const expStatus = document.getElementById('ride-expedition-status');

          if (expDate) expDate.textContent = tripToShow.date || 'TBD';
          if (expTime) expTime.textContent = tripToShow.time || (tripToShow.hours ? `${tripToShow.hours}:${tripToShow.mins || '00'}` : 'TBD');
          if (expBudget) expBudget.textContent = '₹' + (tripToShow.budget || 0).toLocaleString();
          if (expStatus) expStatus.textContent = tripToShow.status || 'Active';
          
          const mapIframe = document.getElementById('ride-map-iframe');
          const destinationLink = document.getElementById('ride-destination-link');
          
          if (tripToShow.map_link) {
            if (mapIframe) {
              const getEmbedUrl = (url) => {
                try {
                  const urlObj = new URL(url);
                  if (urlObj.hostname.includes('google.com') && urlObj.pathname.includes('/maps/d/')) {
                    if (!urlObj.searchParams.has('embed')) return url.replace('/edit', '/embed') + '&embed=true';
                  }
                  return url;
                } catch { return url; }
              };
              mapIframe.src = getEmbedUrl(tripToShow.map_link);
            }
            if (destinationLink) {
              destinationLink.href = tripToShow.map_link;
              destinationLink.classList.remove('hidden');
            }
          } else {
            if (destinationLink) {
              const linkVal = tripToShow.location ? 
                              `https://maps.google.com/?q=${encodeURIComponent(tripToShow.location)}` : 
                              'https://maps.google.com/?q=Stelvio+Pass';
              destinationLink.href = linkVal;
              destinationLink.classList.remove('hidden');
            }
          }
        }
      } catch (err) {
        console.error('Failed to load flight deck trip:', err);
      }
    };
    loadFlightDeckTrip();

    if (nextStopDistEl) {
      if (window.activeTripStops && window.activeTripStops.length > 0) {
        const rawDist = window.activeTripStops[0].distance;
        const cleanedDist = typeof rawDist === 'string' ? rawDist.replace(/[^\d.]/g, '') : rawDist;
        nextStopDistEl.textContent = cleanedDist || rawDist;
      } else {
        nextStopDistEl.textContent = "12.4";
      }
    }

    // Fetch primary bike
    let primaryBike = null;
    try {
      const bikes = await ApiClient.bikes.getByOwner(riderId);
      primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
      
      if (primaryBike) {
        if (bikeName) bikeName.textContent = primaryBike.brand || '';
        if (bikeModelYear) bikeModelYear.textContent = `${primaryBike.model || ''} (${primaryBike.year || ''})`;
        if (bikeImg && primaryBike.photo) {
          bikeImg.src = primaryBike.photo;
          bikeImg.alt = `${primaryBike.brand} ${primaryBike.model}`;
        }
        if (odometerEl) {
          odometerEl.textContent = `${(primaryBike.odometer || 0).toLocaleString()} KM`;
        }
        if (activeModeLabel) {
          activeModeLabel.textContent = (primaryBike.mode || 'TOURING').toUpperCase();
        }

        // Highlight mode buttons
        const modes = ['touring', 'sport', 'track', 'rain'];
        const updateModeUI = (activeMode) => {
          modes.forEach(m => {
            const btn = document.getElementById(`ride-mode-${m}`);
            if (btn) {
              if (m === activeMode.toLowerCase()) {
                btn.className = 'py-2 rounded bg-primary text-background border border-primary/20 font-label-caps text-[10px] font-bold transition-all hover:bg-primary/95 active:scale-95';
              } else {
                btn.className = 'py-2 rounded bg-surface-container/60 text-primary border border-white/5 font-label-caps text-[10px] font-bold transition-all hover:bg-surface-bright active:scale-95';
              }
            }
          });
          if (activeModeLabel) {
            activeModeLabel.textContent = activeMode.toUpperCase();
          }
        };

        updateModeUI(primaryBike.mode || 'TOURING');

        // Bind mode buttons click
        modes.forEach(m => {
          document.getElementById(`ride-mode-${m}`)?.addEventListener('click', async () => {
            try {
              const uppercaseMode = m.toUpperCase();
              await ApiClient.bikes.updateMode(primaryBike.id, uppercaseMode);
              primaryBike.mode = uppercaseMode;
              updateModeUI(uppercaseMode);
            } catch (err) {
              console.error('Failed to update bike mode:', err);
            }
          });
        });
      }
    } catch (err) {
      console.error('Failed to load primary bike on flight deck:', err);
    }

    // Telemetry Stream Simulator
    let isSimulating = false;
    let simInterval = null;

    const stopSimulation = () => {
      isSimulating = false;
      if (simInterval) {
        clearInterval(simInterval);
        simInterval = null;
      }
      const pauseResumeBtn = document.getElementById('ride-session-pause-resume-btn');
      if (pauseResumeBtn) {
        pauseResumeBtn.innerHTML = `
          <span class="material-symbols-outlined text-[14px]">play_arrow</span>
          <span>${window.rideDurationSeconds > 0 ? 'RESUME SESSION' : 'START SESSION'}</span>
        `;
      }
      if (teleToggle) {
        teleToggle.setAttribute('aria-checked', 'false');
        const knob = teleToggle.querySelector('span');
        if (knob) {
          knob.className = 'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out translate-x-0';
        }
        teleToggle.className = 'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-surface-variant';
      }
      if (streamDot) {
        streamDot.className = 'w-1.5 h-1.5 rounded-full bg-outline';
      }
      if (statusBadge) {
        statusBadge.textContent = 'STANDBY';
        statusBadge.className = 'font-label-caps text-[8px] text-outline tracking-wider uppercase';
      }
      if (speedEl) speedEl.textContent = '0';
      if (rpmEl) rpmEl.textContent = '0';

      // Update user fleet card
      const fleetUserSpeed = document.getElementById('ride-fleet-user-speed');
      const fleetUserDot = document.getElementById('ride-fleet-user-dot');
      const fleetUserStatus = document.getElementById('ride-fleet-user-status');
      if (fleetUserSpeed) fleetUserSpeed.textContent = '0 KM/H';
      if (fleetUserDot) fleetUserDot.className = 'w-1.5 h-1.5 rounded-full bg-outline';
      if (fleetUserStatus) fleetUserStatus.textContent = 'Standby';
    };

    const startSimulation = () => {
      isSimulating = true;
      const pauseResumeBtn = document.getElementById('ride-session-pause-resume-btn');
      if (pauseResumeBtn) {
        pauseResumeBtn.innerHTML = `
          <span class="material-symbols-outlined text-[14px]">pause</span>
          <span>PAUSE SESSION</span>
        `;
      }
      if (teleToggle) {
        teleToggle.setAttribute('aria-checked', 'true');
        const knob = teleToggle.querySelector('span');
        if (knob) {
          knob.className = 'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-background shadow ring-0 transition duration-200 ease-in-out translate-x-5';
        }
        teleToggle.className = 'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-primary';
      }
      if (streamDot) {
        streamDot.className = 'w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse';
      }
      if (statusBadge) {
        statusBadge.textContent = 'LIVE';
        statusBadge.className = 'font-label-caps text-[8px] text-primary tracking-wider uppercase font-bold drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]';
      }

      // Update user fleet card status
      const fleetUserDot = document.getElementById('ride-fleet-user-dot');
      const fleetUserStatus = document.getElementById('ride-fleet-user-status');
      if (fleetUserDot) fleetUserDot.className = 'w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse';
      if (fleetUserStatus) fleetUserStatus.textContent = 'Active';

      simInterval = setInterval(async () => {
        if (!document.getElementById('ride-metric-speed')) {
          clearInterval(simInterval);
          return;
        }

        // Generate realistic values
        const randomSpeed = Math.floor(82 + Math.random() * 38);
        const randomRpm = Math.floor(4500 + Math.random() * 3200);
        const randomTemp = (92.5 + Math.random() * 3.5).toFixed(1);
        const randomPsi = (35.8 + Math.random() * 0.8).toFixed(1);
        const randomElev = Math.floor(2142 + Math.random() * 12);
        
        window.rideDurationSeconds++;
        
        if (speedEl) speedEl.textContent = randomSpeed.toString();
        if (rpmEl) rpmEl.textContent = randomRpm.toString();
        if (tempEl) tempEl.textContent = randomTemp.toString();
        if (psiEl) psiEl.textContent = randomPsi.toString();
        if (elevationEl) elevationEl.textContent = randomElev.toLocaleString();
        const mapElevEl = document.getElementById('ride-map-elevation');
        if (mapElevEl) mapElevEl.textContent = randomElev.toLocaleString();
        if (durationText) durationText.textContent = formatDuration(window.rideDurationSeconds);

        const fleetUserSpeed = document.getElementById('ride-fleet-user-speed');
        if (fleetUserSpeed) fleetUserSpeed.textContent = randomSpeed.toString() + ' KM/H';

        if (primaryBike) {
          // Increment odometer slightly and decrement range slightly
          primaryBike.odometer = (primaryBike.odometer || 0) + 0.02;
          const rangeVal = Math.max(0, 340 - Math.floor(window.rideDurationSeconds / 10));
          
          if (odometerEl) odometerEl.textContent = `${Math.floor(primaryBike.odometer).toLocaleString()} KM`;
          if (rangeEl) rangeEl.textContent = rangeVal.toString();
          
          // Periodically save odometer to DB (e.g. every 10 seconds)
          if (window.rideDurationSeconds % 10 === 0) {
            try {
              await ApiClient.bikes.updateOdometer(primaryBike.id, Math.floor(primaryBike.odometer));
            } catch (e) {
              console.warn('Odometer auto-save failed:', e);
            }
          }
        }
      }, 1000);
    };

    teleToggle?.addEventListener('click', () => {
      if (isSimulating) {
        stopSimulation();
      } else {
        startSimulation();
      }
    });

    const pauseResumeBtn = document.getElementById('ride-session-pause-resume-btn');
    if (pauseResumeBtn) {
      if (isSimulating) {
        pauseResumeBtn.innerHTML = `
          <span class="material-symbols-outlined text-[14px]">pause</span>
          <span>PAUSE SESSION</span>
        `;
      } else {
        pauseResumeBtn.innerHTML = `
          <span class="material-symbols-outlined text-[14px]">play_arrow</span>
          <span>${window.rideDurationSeconds > 0 ? 'RESUME SESSION' : 'START SESSION'}</span>
        `;
      }
      pauseResumeBtn.addEventListener('click', () => {
        if (isSimulating) {
          stopSimulation();
        } else {
          startSimulation();
        }
      });
    }

    // Quick Actions
    document.getElementById('ride-action-log-service')?.addEventListener('click', () => {
      if (primaryBike) {
        document.getElementById('log-service-bike-id').value = primaryBike.id;
        document.getElementById('log-service-modal-title').textContent = 'Log Service';
        document.getElementById('log-service-bike-name').textContent =
          `${primaryBike.brand} ${primaryBike.model} (${primaryBike.year})`;

        // Pre-fill today's date
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('log-service-date').value = today;

        // Pre-fill mileage
        document.getElementById('log-service-mileage').value = Math.floor(primaryBike.odometer || 0);

        // Reset edit state
        const submitBtn = document.getElementById('log-service-submit-btn');
        delete submitBtn.dataset.editIdx;
        submitBtn.textContent = 'Save Service Record';

        // Render existing history
        if (window.renderServiceHistory) window.renderServiceHistory(primaryBike.id);

        document.getElementById('log-service-modal')?.classList.remove('hidden');
      }
    });

    document.getElementById('ride-action-add-stop')?.addEventListener('click', () => {
      document.getElementById('add-stop-modal')?.classList.remove('hidden');
    });
    
    document.getElementById('ride-action-edit-timeline')?.addEventListener('click', () => {
      document.getElementById('add-stop-modal')?.classList.remove('hidden');
    });

    // SOS hold trigger
    const sosTrigger = document.getElementById('ride-sos-trigger-card');
    const sosBar = document.getElementById('ride-sos-progress-bar');
    let sosTimer;

    if (sosTrigger && sosBar) {
      sosTrigger.addEventListener('mousedown', () => {
        sosTrigger.classList.add('scale-95');
        sosBar.style.width = '100%';
        sosTimer = setTimeout(() => {
          alert('EMERGENCY SOS SIGNAL TRANSMITTED TO AUTHORITIES!');
          sosBar.style.width = '0';
          sosTrigger.classList.remove('scale-95');
        }, 3000);
      });

      const cancelSOS = () => {
        sosTrigger.classList.remove('scale-95');
        sosBar.style.width = '0';
        clearTimeout(sosTimer);
      };

      sosTrigger.addEventListener('mouseup', cancelSOS);
      sosTrigger.addEventListener('mouseleave', cancelSOS);
    }

    // Cleanups on navigating away
    window.addEventListener('hashchange', function cleanup() {
      clearInterval(clockInterval);
      if (simInterval) clearInterval(simInterval);
      window.removeEventListener('hashchange', cleanup);
    });
  }

  initAuthScripts() {
    const tabSignIn = document.getElementById('tab-signin');
    const tabEnlist = document.getElementById('tab-enlist');

    if (tabSignIn && tabEnlist) {
      tabSignIn.addEventListener('click', () => {
        tabSignIn.className = 'pb-4 font-label-caps text-label-caps text-primary border-b border-primary transition-all active:scale-95';
        tabEnlist.className = 'pb-4 font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-all active:scale-95';
      });

      tabEnlist.addEventListener('click', () => {
        tabEnlist.className = 'pb-4 font-label-caps text-label-caps text-primary border-b border-primary transition-all active:scale-95';
        tabSignIn.className = 'pb-4 font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-all active:scale-95';
      });
    }

    const btnAuth = document.getElementById('btn-authorize');
    const btnGuest = document.getElementById('btn-guest');

    if (btnAuth) {
      btnAuth.addEventListener('click', () => {
        window.currentRiderId = 'rider-alex';
        window.location.hash = '#/dashboard';
      });
    }
    if (btnGuest) {
      btnGuest.addEventListener('click', () => {
        window.currentRiderId = 'rider-alex';
        window.location.hash = '#/dashboard';
      });
    }
  }

  initDashboardScripts() {
    // Clock tick
    const timeDisplay = document.getElementById('current-time');
    const clockInterval = setInterval(() => {
      const el = document.getElementById('current-time');
      if (!el) {
        clearInterval(clockInterval);
        return;
      }
      const now = new Date();
      el.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
    }, 1000);

    // Countdown tick
    const countdownInterval = setInterval(() => {
      const daysEl = document.getElementById('countdown-days');
      const hoursEl = document.getElementById('countdown-hours');
      const minsEl = document.getElementById('countdown-minutes');
      const secondsEl = document.getElementById('countdown-seconds');
      if (!daysEl && !hoursEl && !minsEl && !secondsEl) {
        clearInterval(countdownInterval);
        return;
      }

      const dateVal = window.activeTrip ? (window.activeTrip.date || '2026-06-15') : '2026-06-15';
      const timeVal = window.activeTrip ? (window.activeTrip.time || '08:00') : '08:00';
      const targetDate = new Date(`${dateVal}T${timeVal}`);
      const now = new Date();
      const diffMs = targetDate.getTime() - now.getTime();

      let days = 0, hours = 0, mins = 0, secs = 0;
      if (diffMs > 0) {
        const diffSecs = Math.floor(diffMs / 1000);
        secs = diffSecs % 60;
        mins = Math.floor(diffSecs / 60) % 60;
        hours = Math.floor(diffSecs / 3600) % 24;
        days = Math.floor(diffSecs / 86400);
      }

      if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
      if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
      if (minsEl) minsEl.textContent = mins.toString().padStart(2, '0');
      if (secondsEl) secondsEl.textContent = secs.toString().padStart(2, '0');
    }, 1000);

    // Bind click events for stats and sidebar buttons to trigger modals
    document.getElementById('stat-fleet-btn')?.addEventListener('click', () => {
      document.getElementById('add-member-modal')?.classList.remove('hidden');
    });

    document.getElementById('stat-altitude-btn')?.addEventListener('click', () => {
      document.getElementById('add-stop-modal')?.classList.remove('hidden');
    });

    document.getElementById('stat-budget-btn')?.addEventListener('click', () => {
      window.location.hash = '#/vault';
    });

    document.getElementById('sidebar-add-stop-btn')?.addEventListener('click', () => {
      document.getElementById('add-stop-modal')?.classList.remove('hidden');
    });

    // Cleanups on navigating away from dashboard
    window.addEventListener('hashchange', function cleanup() {
      clearInterval(clockInterval);
      clearInterval(countdownInterval);
      window.removeEventListener('hashchange', cleanup);
    });

    // Handle sidebar join active expedition input
    const sidebarInput = document.getElementById('sidebar-trip-input');
    const sidebarBtn = document.getElementById('sidebar-trip-btn');
    if (sidebarBtn && sidebarInput) {
      const handleSidebarJoin = () => {
        const code = sidebarInput.value.trim().toUpperCase();
        if (code) {
          window.activeTrip = {
            name: "Joined: " + code,
            distance: 850,
            fleet: 5,
            altitude: 1800,
            map_link: "https://maps.google.com/maps?q=Stelvio%20Pass&t=&z=12&ie=UTF8&iwloc=&output=embed",
            days: 1,
            code: code,
            isJoined: true
          };

          try {
            localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
            window.activeTripMembers = [];
            window.activeTripStops = [];
            localStorage.setItem('activeTripMembers', JSON.stringify([]));
            localStorage.setItem('activeTripStops', JSON.stringify([]));
          } catch (err) {
            console.error(err);
          }

          // Update header badge
          const badge = document.getElementById('header-trip-badge');
          if (badge) {
            badge.textContent = `TRIP: ${code}`;
          }

          sidebarInput.value = '';

          // Redirect to dashboard
          window.location.hash = '#/dashboard';
          this.handleRouting();
        } else {
          alert('Please enter a valid trip code.');
        }
      };

      sidebarBtn.addEventListener('click', handleSidebarJoin);
      sidebarInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleSidebarJoin();
        }
      });
    }

    // Trigger Edit Trip modal from dashboard card title
    document.getElementById('dashboard-trip-details-trigger')?.addEventListener('click', () => {
      if (window.activeTrip) {
        document.getElementById('edit-trip-name').value = window.activeTrip.name;
        document.getElementById('edit-trip-location').value = window.activeTrip.location || '';
        document.getElementById('edit-trip-distance').value = window.activeTrip.distance || 0;
        document.getElementById('edit-trip-fleet').value = window.activeTrip.fleet || 0;
        document.getElementById('edit-trip-map-link').value = window.activeTrip.map_link || '';
        document.getElementById('edit-trip-days').value = window.activeTrip.days || 0;
        document.getElementById('edit-trip-budget').value = window.activeTrip.budget || 0;
        document.getElementById('edit-trip-stay').value = window.activeTrip.stay || '';
        document.getElementById('edit-trip-date').value = window.activeTrip.date || '';
        document.getElementById('edit-trip-time').value = window.activeTrip.time || '';
      }
      document.getElementById('edit-trip-modal')?.classList.remove('hidden');
    });

    // Handle Complete Mission click
    document.getElementById('dashboard-btn-complete')?.addEventListener('click', async () => {
      if (!window.activeTrip || !window.activeTrip.id) return;
      if (window.activeTrip.status === 'Completed') return;
      if (!confirm('Are you sure you want to mark the current expedition as COMPLETED? This will freeze telemetry logs.')) return;

      try {
        const tripId = window.activeTrip.id;
        window.activeTrip.status = 'Completed';
        localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
        
        // Update status in SQLite database via API
        if (window.ApiClient && window.ApiClient.trips && window.ApiClient.trips.update) {
          await ApiClient.trips.update(tripId, {
            name: window.activeTrip.name,
            distance: window.activeTrip.distance + ' KM',
            riders: window.activeTrip.fleet + ' RIDERS',
            altitude: (window.activeTrip.altitude || 2800) + ' M',
            days: window.activeTrip.days.toString().padStart(2, '0'),
            hours: window.activeTrip.time ? window.activeTrip.time.split(':')[0] : '12',
            mins: window.activeTrip.time ? window.activeTrip.time.split(':')[1] : '00',
            status: 'Completed',
            map_link: window.activeTrip.map_link || '',
            date: window.activeTrip.date || null,
            time: window.activeTrip.time || null,
            stay: window.activeTrip.stay || null,
            budget: window.activeTrip.budget !== undefined ? window.activeTrip.budget : null
          });
        }
        
        window.showToast('Expedition status: COMPLETED. Mission logged to archives.', 'success');
        this.handleRouting();
      } catch (err) {
        console.error('Failed to complete trip:', err);
        window.showToast('Failed to sync completed status with database.', 'error');
      }
    });

    // Expedition Registry Tabs
    const tabNext = document.getElementById('registry-tab-next');
    const tabCompleted = document.getElementById('registry-tab-completed');
    const listNext = document.getElementById('registry-list-next');
    const listCompleted = document.getElementById('registry-list-completed');

    if (tabNext && tabCompleted && listNext && listCompleted) {
      tabNext.addEventListener('click', () => {
        tabNext.className = 'px-4 py-1.5 rounded-full font-label-caps font-bold transition-all bg-primary text-background text-[10px]';
        tabCompleted.className = 'px-4 py-1.5 rounded-full font-label-caps font-bold transition-all text-on-surface-variant hover:text-primary text-[10px]';
        listNext.classList.remove('hidden');
        listCompleted.classList.add('hidden');
      });

      tabCompleted.addEventListener('click', () => {
        tabCompleted.className = 'px-4 py-1.5 rounded-full font-label-caps font-bold transition-all bg-primary text-background text-[10px]';
        tabNext.className = 'px-4 py-1.5 rounded-full font-label-caps font-bold transition-all text-on-surface-variant hover:text-primary text-[10px]';
        listCompleted.classList.remove('hidden');
        listNext.classList.add('hidden');
      });
    }

    // Load registry data
    this.loadExpeditionRegistry();
  }

  async loadExpeditionRegistry() {
    const listNext = document.getElementById('registry-list-next');
    const listCompleted = document.getElementById('registry-list-completed');
    if (!listNext && !listCompleted) return;

    try {
      const trips = await ApiClient.trips.getAll();
      
      const parseTripDate = (t) => {
        const dateStr = t.date || (t.created_at ? t.created_at.split('T')[0] : '2026-06-15');
        const timeStr = t.time || (t.hours ? `${t.hours}:${t.mins || '00'}` : '12:00');
        return new Date(`${dateStr}T${timeStr}`);
      };

      const nextTrips = trips
        .filter(t => t.status !== 'Completed')
        .map(t => ({ ...t, parsedDate: parseTripDate(t) }))
        .sort((a, b) => a.parsedDate - b.parsedDate);

      const completedTrips = trips
        .filter(t => t.status === 'Completed')
        .map(t => ({ ...t, parsedDate: parseTripDate(t) }))
        .sort((a, b) => b.parsedDate - a.parsedDate);

      const activeId = window.activeTrip ? window.activeTrip.id : null;

      const getStatusClass = (status) => {
        if (status === 'Active') return 'bg-red-500/10 text-red-500 border border-red-500/20 animate-pulse';
        if (status === 'Pre-Flight') return 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
        if (status === 'Scheduled') return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
        return 'bg-outline-variant/10 text-outline border border-outline-variant/20';
      };

      // 1. Render Next Trips
      if (listNext) {
        if (nextTrips.length === 0) {
          listNext.innerHTML = `
            <div class="text-center py-8 text-xs opacity-50 font-label-caps">
              <span class="material-symbols-outlined text-3xl block mb-2">radar</span>
              NO ACTIVE OR SCHEDULED EXPEDITIONS.
            </div>`;
        } else {
          listNext.innerHTML = nextTrips.map(trip => {
            const isActive = trip.id === activeId;
            return `
              <div class="glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 relative group hover:border-primary/50 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <span class="material-symbols-outlined text-primary text-[20px]">directions_bike</span>
                  </div>
                  <div>
                    <h4 class="font-headline-lg-mobile text-[13px] text-primary font-bold">${trip.name}</h4>
                    <p class="font-label-caps text-[9px] text-outline mt-0.5">${trip.distance || '0 KM'} · ${trip.riders || '1 RIDER'} · ${trip.days || '1'} DAYS</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="px-2 py-0.5 rounded text-[8px] font-label-caps ${getStatusClass(trip.status)}">
                    ${trip.status}
                  </span>
                  <div class="flex gap-2">
                    ${isActive ? 
                      `<span class="bg-primary/20 text-primary border border-primary/30 px-3 py-1.5 rounded-full text-[8px] font-label-caps font-bold">ACTIVE NOW</span>` :
                      `<button class="bg-primary text-background font-label-caps text-[8px] px-3 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-transform duration-150 font-bold make-active-btn" data-id="${trip.id}">MAKE ACTIVE</button>`
                    }
                  </div>
                </div>
              </div>`;
          }).join('');
        }
      }

      // 2. Render Completed Trips
      if (listCompleted) {
        if (completedTrips.length === 0) {
          listCompleted.innerHTML = `
            <div class="text-center py-8 text-xs opacity-50 font-label-caps">
              <span class="material-symbols-outlined text-3xl block mb-2">history</span>
              NO COMPLETED EXPEDITIONS REGISTERED.
            </div>`;
        } else {
          listCompleted.innerHTML = completedTrips.map(trip => {
            const isActive = trip.id === activeId;
            return `
              <div class="glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 relative group hover:border-primary/50 transition-colors opacity-75 hover:opacity-100">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
                    <span class="material-symbols-outlined text-green-500 text-[20px]">task_alt</span>
                  </div>
                  <div>
                    <h4 class="font-headline-lg-mobile text-[13px] text-primary font-bold">${trip.name}</h4>
                    <p class="font-label-caps text-[9px] text-outline mt-0.5">${trip.distance || '0 KM'} · ${trip.riders || '1 RIDER'} · ${trip.days || '1'} DAYS</p>
                  </div>
                </div>
                <div class="flex items-center gap-3">
                  <span class="px-2 py-0.5 rounded text-[8px] font-label-caps bg-green-500/10 text-green-500 border border-green-500/20">
                    COMPLETED
                  </span>
                  <div class="flex gap-2">
                    ${isActive ? 
                      `<span class="bg-primary/20 text-primary border border-primary/30 px-3 py-1.5 rounded-full text-[8px] font-label-caps font-bold">ACTIVE NOW</span>` :
                      `<button class="bg-primary text-background font-label-caps text-[8px] px-3 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-transform duration-150 font-bold make-active-btn" data-id="${trip.id}">MAKE ACTIVE</button>`
                    }
                    <button class="bg-error/10 hover:bg-error/20 text-error font-label-caps text-[8px] px-3 py-1.5 rounded border border-error/20 transition-all font-bold delete-trip-btn" data-id="${trip.id}">
                      DELETE
                    </button>
                  </div>
                </div>
              </div>`;
          }).join('');
        }
      }

      // 3. Wire Up "Make Active" Buttons
      document.querySelectorAll('.make-active-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-id');
          btn.textContent = 'SYNCING...';
          btn.disabled = true;
          try {
            const apiTrip = await ApiClient.trips.getById(id);
            if (apiTrip) {
              const budgetData = await ApiClient.budget.get(id);
              window.activeTrip = {
                id: apiTrip.id,
                name: apiTrip.name,
                location: apiTrip.name.includes('Alpine') ? 'Milan to Stelvio Pass' :
                          apiTrip.name.includes('Coastal') ? 'Amalfi Coast Route' :
                          apiTrip.name.includes('Desert') ? 'Sahara Route' : 'Milan to Stelvio Pass',
                distance: parseInt(apiTrip.distance) || 850,
                fleet: parseInt(apiTrip.riders) || 5,
                altitude: parseInt(apiTrip.altitude) || 2800,
                days: parseInt(apiTrip.days) || 1,
                budget: budgetData ? parseFloat(budgetData.total_budget) : 50000,
                date: apiTrip.created_at ? apiTrip.created_at.split('T')[0] : '2026-06-15',
                time: `${apiTrip.hours || '12'}:${apiTrip.mins || '00'}`,
                code: apiTrip.id.substring(0, 7).toUpperCase(),
                stay: 'Grand Hotel Stelvio',
                status: apiTrip.status
              };
              localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
              
              // Load database team members and pit stops
              try {
                const members = await ApiClient.team.getByTrip(id);
                if (members && members.length) {
                  window.activeTripMembers = members.map(m => ({ name: m.name, bike: m.bike || 'BMW R1250GS' }));
                } else {
                  window.activeTripMembers = [];
                }
                localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
              } catch (e) { console.warn(e); }

              try {
                const stops = await ApiClient.pitStops.getByTrip(id);
                if (stops && stops.length) {
                  window.activeTripStops = stops.map(s => ({ name: s.name, time: '10:30 AM', distance: '15.2 KM', desc: s.review }));
                } else {
                  window.activeTripStops = [];
                }
                localStorage.setItem('activeTripStops', JSON.stringify(window.activeTripStops));
              } catch (e) { console.warn(e); }

              window.showToast(`Active expedition switched to: ${apiTrip.name}`, 'success');
              this.handleRouting();
            }
          } catch (err) {
            console.error('Failed to make trip active:', err);
            window.showToast('Connection error. Failed to select active trip.', 'error');
            btn.textContent = 'MAKE ACTIVE';
            btn.disabled = false;
          }
        });
      });

      // 4. Wire Up "Delete" Buttons
      document.querySelectorAll('.delete-trip-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-id');
          if (!confirm('Are you sure you want to permanently delete this expedition record from the database archives?')) return;

          try {
            await ApiClient.trips.delete(id);
            window.showToast('Expedition record deleted successfully.', 'success');
            
            // If the deleted trip was the currently active one, reset activeTrip
            if (window.activeTrip && window.activeTrip.id === id) {
              window.activeTrip = null;
              localStorage.removeItem('activeTrip');
            }
            this.handleRouting();
          } catch (err) {
            console.error('Failed to delete trip:', err);
            window.showToast('Connection error. Failed to delete expedition record.', 'error');
          }
        });
      });

    } catch (err) {
      console.error('Registry loading error:', err);
    }
  }



  async initTeamScripts() {
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText('#90210-GX');
        alert('Formation Code Copied to Clipboard!');
      });
    }

    // Toggle button simulation
    const protocolAuto = document.getElementById('protocol-auto');
    if (protocolAuto) {
      protocolAuto.addEventListener('click', () => {
        const inner = protocolAuto.querySelector('div');
        if (inner.classList.contains('right-1')) {
          inner.classList.remove('right-1');
          inner.classList.add('left-1');
          protocolAuto.className = 'w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer border border-white/10';
        } else {
          inner.classList.remove('left-1');
          inner.classList.add('right-1');
          protocolAuto.className = 'w-12 h-6 bg-primary rounded-full relative cursor-pointer';
        }
      });
    }

    const protocolTelemetry = document.getElementById('protocol-telemetry');
    if (protocolTelemetry) {
      protocolTelemetry.addEventListener('click', () => {
        const inner = protocolTelemetry.querySelector('div');
        if (inner.classList.contains('left-1')) {
          inner.classList.remove('left-1');
          inner.classList.add('right-1');
          protocolTelemetry.className = 'w-12 h-6 bg-primary rounded-full relative cursor-pointer';
        } else {
          inner.classList.remove('right-1');
          inner.classList.add('left-1');
          protocolTelemetry.className = 'w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer border border-white/10';
        }
      });
    }

    // Approve/decline request
    const btnApprove = document.getElementById('btn-approve-rider');
    const btnDecline = document.getElementById('btn-decline-rider');
    const pendingCard = document.getElementById('pending-rider-card');

    if (btnApprove && pendingCard) {
      btnApprove.addEventListener('click', async () => {
        pendingCard.style.transition = 'all 0.5s ease-out';
        pendingCard.style.opacity = '0';
        pendingCard.style.transform = 'scale(0.9)';
        
        try {
          if (window.activeTrip && window.activeTrip.id) {
            await ApiClient.team.addMember(window.activeTrip.id, 'rider-elena');
          }
        } catch (err) {
          console.error('Failed to add Elena Rossi to database team:', err);
        }

        setTimeout(() => {
          pendingCard.remove();
          // Add to activeTripMembers
          window.activeTripMembers.push({
            name: "Elena Rossi",
            bike: "BMW R1250GS"
          });
          // Update activeTrip fleet count
          if (window.activeTrip) {
            window.activeTrip.fleet = (window.activeTrip.fleet || 0) + 1;
            try {
              localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
            } catch (err) { console.error(err); }
          }
          try {
            localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));
          } catch (err) { console.error(err); }

          this.handleRouting();
        }, 500);
      });
    }

    if (btnDecline && pendingCard) {
      btnDecline.addEventListener('click', () => {
        pendingCard.style.transition = 'all 0.5s ease-out';
        pendingCard.style.opacity = '0';
        pendingCard.style.transform = 'scale(0.9)';
        window.elenaDeclined = true;
        setTimeout(() => pendingCard.remove(), 500);
      });
    }

    // Nearby Riders logic
    const nearbyContainer = document.getElementById('nearby-riders-container');
    if (nearbyContainer) {
      try {
        const allRiders = await ApiClient.riders.getAll();
        
        // Identify which riders are already in the active formation/members
        const activeNames = ['Marcus Vane', 'Jaxson Thorne', 'Alex Thorne'];
        if (window.activeTripMembers) {
          window.activeTripMembers.forEach(m => activeNames.push(m.name));
        }

        // Elena Rossi is handled as a pending card if not approved
        const isElenaApproved = window.activeTripMembers && window.activeTripMembers.some(m => m.name === "Elena Rossi");
        const excludeIds = ['rider-alex']; // Don't show ourselves
        if (!isElenaApproved && !window.elenaDeclined) {
          excludeIds.push('rider-elena'); // Elena Rossi is in the pending requests section
        }

        const nearbyRiders = allRiders.filter(r => !activeNames.includes(r.name) && !excludeIds.includes(r.id));
        
        if (nearbyRiders.length === 0) {
          nearbyContainer.innerHTML = `
            <div class="sm:col-span-3 text-center py-12 opacity-40">
              <span class="material-symbols-outlined text-4xl block mb-2">radar</span>
              <p class="font-label-caps text-[11px]">NO NEARBY OPERATORS DETECTED IN THIS SECTOR.</p>
            </div>`;
          return;
        }

        nearbyContainer.innerHTML = ''; // Clear loading placeholder

        for (const rider of nearbyRiders) {
          // Fetch rider's bikes to show correct machine info
          let bikeNameText = 'Unknown Machine';
          try {
            const bikes = await ApiClient.bikes.getByOwner(rider.id);
            const primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
            if (primaryBike) {
              bikeNameText = `${primaryBike.brand} ${primaryBike.model}`;
            }
          } catch (e) {
            console.error('Failed to get bike info for nearby rider:', e);
          }

          // Mock sector coordinates & distance for visual realism
          const sectorCoords = rider.id === 'rider-sara' ? 'LAT 45.41 · LON 75.66' : 'LAT 45.44 · LON 75.71';
          const distanceValue = rider.id === 'rider-sara' ? '1.4 KM' : '3.8 KM';

          const card = document.createElement('div');
          card.className = 'glass-card rounded-xl p-6 chrome-border flex flex-col gap-6 relative transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]';
          card.innerHTML = `
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-full overflow-hidden border border-white/20 p-0.5">
                  <img class="w-full h-full object-cover rounded-full" src="${rider.profile_pic || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk5B_'}"/>
                </div>
                <div>
                  <h3 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">${rider.name}</h3>
                  <span class="font-label-caps text-[10px] text-on-surface-variant">${rider.tier || 'MEMBER'}</span>
                </div>
              </div>
              <span class="bg-primary/20 text-primary font-label-caps text-[9px] px-2 py-0.5 rounded border border-primary/30">${distanceValue}</span>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="font-label-caps text-label-caps text-on-surface-variant">Bike</span>
                <span class="font-body-md text-body-md text-primary">${bikeNameText}</span>
              </div>
              <div class="flex justify-between border-b border-white/5 pb-2">
                <span class="font-label-caps text-label-caps text-on-surface-variant">Location</span>
                <span class="font-body-md text-body-md text-secondary truncate max-w-[180px]" title="${sectorCoords}">${sectorCoords}</span>
              </div>
            </div>
            <div class="flex gap-2 mt-auto">
              <button class="flex-1 bg-surface-container-highest text-primary py-2 rounded-lg border border-white/10 font-label-caps text-label-caps hover:bg-surface-bright transition-colors uppercase tracking-widest" onclick="window.viewingRiderId='${rider.id}'; window.location.hash='#/garage';">Profile</button>
              <button class="flex-1 bg-primary text-on-primary py-2 rounded-lg font-label-caps text-label-caps hover:scale-105 transition-transform active:scale-95 uppercase tracking-widest connect-nearby-btn" data-rider-id="${rider.id}" data-rider-name="${rider.name}" data-rider-bike="${bikeNameText}">Connect</button>
            </div>
          `;
          nearbyContainer.appendChild(card);
        }

        // Attach connect button events
        nearbyContainer.querySelectorAll('.connect-nearby-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const riderId = btn.getAttribute('data-rider-id');
            const riderName = btn.getAttribute('data-rider-name');
            const riderBike = btn.getAttribute('data-rider-bike');

            btn.textContent = 'CONNECTING...';
            btn.disabled = true;
            btn.classList.add('opacity-70');

            try {
              const tripId = (window.activeTrip && window.activeTrip.id) ? window.activeTrip.id : 'trans-alpine';
              
              // 1. Save to team members database via API
              await ApiClient.team.addMember(tripId, riderId);

              // 2. Add to local activeTripMembers list
              window.activeTripMembers.push({
                name: riderName,
                bike: riderBike
              });
              localStorage.setItem('activeTripMembers', JSON.stringify(window.activeTripMembers));

              // 3. Update active trip fleet size
              if (window.activeTrip) {
                window.activeTrip.fleet = (window.activeTrip.fleet || 0) + 1;
                localStorage.setItem('activeTrip', JSON.stringify(window.activeTrip));
                
                // Save update to server API
                await ApiClient.trips.update(window.activeTrip.id, {
                  name: window.activeTrip.name,
                  distance: window.activeTrip.distance + ' KM',
                  riders: window.activeTrip.fleet + ' RIDERS',
                  altitude: (window.activeTrip.altitude || 2800) + ' M',
                  days: window.activeTrip.days.toString().padStart(2, '0'),
                  hours: window.activeTrip.time ? window.activeTrip.time.split(':')[0] : '12',
                  mins: window.activeTrip.time ? window.activeTrip.time.split(':')[1] : '00',
                  status: window.activeTrip.status || 'Pre-Flight',
                  map_link: window.activeTrip.map_link || '',
                  date: window.activeTrip.date || null,
                  time: window.activeTrip.time || null,
                  stay: window.activeTrip.stay || null,
                  budget: window.activeTrip.budget !== undefined ? window.activeTrip.budget : null
                });
              }

              // 4. Toast notification and refresh view
              alert(`Link established with ${riderName}! Encryption key synced.`);
              this.handleRouting();
            } catch (err) {
              console.error('Failed to establish connection with operator:', err);
              alert('Failed to establish neural link. Check sector signal.');
              btn.textContent = 'Connect';
              btn.disabled = false;
              btn.classList.remove('opacity-70');
            }
          });
        });

      } catch (err) {
        console.error('Error fetching nearby riders:', err);
        nearbyContainer.innerHTML = `
          <div class="sm:col-span-3 text-center py-12 opacity-40">
            <p class="font-label-caps text-[11px] text-error">FAILED TO SCAN NEARBY OPERATORS SECTOR.</p>
          </div>`;
      }
    }
  }

  async initVaultScripts() {
    const btnExpenses = document.getElementById('vault-btn-expenses');
    const btnBudgets = document.getElementById('vault-btn-budgets');
    const viewExpenses = document.getElementById('vault-view-expenses');
    const viewBudgets = document.getElementById('vault-view-budgets');

    const TRIP_ID = (window.activeTrip && window.activeTrip.id) ? window.activeTrip.id : 'trans-alpine';
    window.totalTripBudget = (window.activeTrip && window.activeTrip.budget !== undefined) ? parseFloat(window.activeTrip.budget) : 80000;

    if (btnExpenses && btnBudgets) {
      btnExpenses.addEventListener('click', () => {
        btnExpenses.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background';
        btnBudgets.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary';
        viewExpenses.classList.remove('hidden');
        viewBudgets.classList.add('hidden');
      });

      btnBudgets.addEventListener('click', () => {
        btnBudgets.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background';
        btnExpenses.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary';
        viewExpenses.classList.add('hidden');
        viewBudgets.classList.remove('hidden');
      });
    }

    // Determine team members
    const activeMembers = [
      { id: 'rider-alex', name: 'YOU' },
      { id: 'rider-marc', name: 'Marcus Vane' },
      { id: 'rider-jaxson', name: 'Jaxson Thorne' }
    ];
    
    const isElenaApproved = window.activeTripMembers && window.activeTripMembers.some(m => m.name === "Elena Rossi");
    if (isElenaApproved) {
      activeMembers.push({ id: 'rider-elena', name: 'Elena Rossi' });
    }

    // Populate "Charge To" dropdown with approved members dynamically
    const chargeToSelect = document.getElementById('expense-charge-to');
    if (chargeToSelect) {
      chargeToSelect.innerHTML = '<option value="split">Split Equally</option>';
      activeMembers.forEach(member => {
        const option = document.createElement('option');
        option.value = member.id;
        option.textContent = member.name === 'rider-alex' ? 'Alex Thorne (YOU)' : member.name;
        chargeToSelect.appendChild(option);
      });
    }

    // Load persisted budget from DB
    try {
      const savedBudget = await ApiClient.budget.get(TRIP_ID);
      if (savedBudget && savedBudget.total_budget) {
        window.totalTripBudget = savedBudget.total_budget;
      }
    } catch (e) { console.warn('Could not load budget from DB:', e); }

    const budgetInput = document.getElementById('fixed-budget-input');
    if (budgetInput) budgetInput.value = window.totalTripBudget;

    const updateVaultUI = async () => {
      try {
        const expenses = await ApiClient.expenses.getByTrip(TRIP_ID);
        const balanceDisplay = document.getElementById('vault-balance');

        // Sum total expenditures
        let totalSpent = 0;
        expenses.forEach(e => { totalSpent += parseFloat(e.amount) || 0; });

        if (balanceDisplay) {
          balanceDisplay.textContent = '₹' + totalSpent.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        // Budget health chip
        const budgetHealthEl = document.querySelector('#vault-view-budgets .font-data-metric.text-xl.text-primary:last-of-type');
        const budgetPctEl = document.querySelector('#vault-view-budgets .font-label-caps.text-primary\/60');
        const budget = window.totalTripBudget || 80000;
        const remaining = budget - totalSpent;
        const pctLeft = Math.max(0, Math.round((remaining / budget) * 100));
        if (budgetHealthEl) budgetHealthEl.textContent = remaining >= 0 ? 'GOOD' : 'OVER';
        if (budgetPctEl) budgetPctEl.textContent = `${pctLeft}% LEFT`;

        // Calculate split budgets
        const memberCount = activeMembers.length;
        const share = budget / memberCount;
        const spentMap = {};
        activeMembers.forEach(m => { spentMap[m.id] = 0; });
        expenses.forEach(exp => {
          const amt = parseFloat(exp.amount) || 0;
          if (exp.created_by === 'split') {
            activeMembers.forEach(m => { spentMap[m.id] += amt / memberCount; });
          } else if (spentMap[exp.created_by] !== undefined) {
            spentMap[exp.created_by] += amt;
          }
        });

        // Render BUDGET ALLOCATION progress bars
        const allocationContainer = document.getElementById('team-budget-allocation-container');
        if (allocationContainer) {
          allocationContainer.innerHTML = '';
          activeMembers.forEach(m => {
            const spent = spentMap[m.id] || 0;
            const pct = Math.min(100, Math.max(0, (spent / share) * 100));
            const left = share - spent;
            const allocationRow = document.createElement('div');
            allocationRow.className = 'space-y-2';
            allocationRow.innerHTML = `
              <div class="flex justify-between text-[10px] font-label-caps">
                <span class="opacity-60">${m.name.toUpperCase()}</span>
                <span class="text-primary">₹${spent.toFixed(2)} / ₹${share.toFixed(2)} (${left >= 0 ? `₹${left.toFixed(2)} left` : `₹${Math.abs(left).toFixed(2)} over`})</span>
              </div>
              <div class="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div class="h-full ${left >= 0 ? 'bg-primary' : 'bg-error'} transition-all duration-500" style="width: ${pct}%"></div>
              </div>
            `;
            allocationContainer.appendChild(allocationRow);
          });
        }

        // Update fixed budget input
        const budgetInput = document.getElementById('fixed-budget-input');
        if (budgetInput) budgetInput.value = budget;

        // Render Recent Logs from Database with Delete button
        const logList = document.getElementById('vault-logs-list');
        if (logList) {
          logList.innerHTML = '';
          if (expenses.length === 0) {
            logList.innerHTML = '<div class="text-center py-6 text-xs opacity-40">No transactions recorded yet.</div>';
          } else {
            const sortedExpenses = [...expenses].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            sortedExpenses.forEach(exp => {
              const card = document.createElement('div');
              card.className = 'glass-panel p-4 rounded-xl flex items-center gap-4 relative overflow-hidden group';

              let chargeLabel = 'Split equally';
              if (exp.created_by !== 'split') {
                const chargedRider = activeMembers.find(m => m.id === exp.created_by);
                chargeLabel = chargedRider ? `For ${chargedRider.name}` : (exp.rider_name || 'Individual');
              }

              const iconMap = { Fuel: 'local_gas_station', Food: 'restaurant', Lodging: 'hotel', Accommodation: 'hotel' };
              const icon = iconMap[exp.category] || 'payments';
              const timeStr = exp.created_at ? new Date(exp.created_at).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

              card.innerHTML = `
                <div class="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 flex-shrink-0">
                  <span class="material-symbols-outlined text-primary">${icon}</span>
                </div>
                <div class="flex-1 min-w-0">
                  <h3 class="font-headline-lg-mobile text-[15px] text-primary truncate">${exp.description || exp.category}</h3>
                  <p class="font-label-caps text-[10px] opacity-50">${chargeLabel} · ${timeStr}</p>
                </div>
                <div class="text-right flex-shrink-0">
                  <p class="font-data-metric text-[18px] text-primary">₹${parseFloat(exp.amount).toFixed(2)}</p>
                  <button class="font-label-caps text-[9px] text-error opacity-0 group-hover:opacity-100 transition-opacity mt-1 hover:underline delete-expense-btn" data-id="${exp.id}">DELETE</button>
                </div>
              `;
              logList.appendChild(card);
            });

            // Wire delete buttons
            logList.querySelectorAll('.delete-expense-btn').forEach(btn => {
              btn.addEventListener('click', async () => {
                if (!confirm('Delete this expense?')) return;
                try {
                  await ApiClient.expenses.delete(btn.getAttribute('data-id'));
                  await updateVaultUI();
                } catch (e) { console.error('Delete failed', e); }
              });
            });
          }
        }
      } catch (err) {
        console.error('Error updating Vault UI:', err);
      }
    };

    // Initialize UI values
    await updateVaultUI();

    // Fixed budget SET button — saves to DB
    const btnUpdateBudget = document.getElementById('btn-update-budget');
    if (btnUpdateBudget) {
      btnUpdateBudget.addEventListener('click', async () => {
        const val = parseFloat(document.getElementById('fixed-budget-input').value);
        if (!isNaN(val) && val > 0) {
          try {
            btnUpdateBudget.textContent = 'SAVING...';
            await ApiClient.budget.save(TRIP_ID, val);
            window.totalTripBudget = val;
            await updateVaultUI();
            btnUpdateBudget.textContent = 'SET';
          } catch (e) {
            console.error('Budget save failed:', e);
            alert('Failed to save budget.');
            btnUpdateBudget.textContent = 'SET';
          }
        }
      });
    }

    // Numpad operations
    let currentEntry = '';
    const entryDisplay = document.getElementById('entry-amount');

    const renderEntry = () => {
      if (entryDisplay) {
        entryDisplay.textContent = currentEntry === '' ? '₹0' : '₹' + currentEntry;
        entryDisplay.classList.add('scale-105');
        setTimeout(() => entryDisplay.classList.remove('scale-105'), 100);
      }
    };

    document.querySelectorAll('.numpad-key[data-val]').forEach(key => {
      key.addEventListener('click', () => {
        const val = key.getAttribute('data-val');
        if (currentEntry.length < 6) {
          currentEntry += val;
          renderEntry();
        }
      });
    });

    const numpadClear = document.getElementById('numpad-clear');
    if (numpadClear) {
      numpadClear.addEventListener('click', () => {
        currentEntry = '';
        renderEntry();
      });
    }

    const numpadSubmit = document.getElementById('numpad-submit');
    if (numpadSubmit) {
      numpadSubmit.addEventListener('click', async () => {
        if (currentEntry !== '') {
          const parsed = parseFloat(currentEntry);
          if (!isNaN(parsed) && parsed > 0) {
            const chargeTo = document.getElementById('expense-charge-to').value;
            const category = document.getElementById('expense-category-select').value;
            const desc = document.getElementById('expense-desc-input').value.trim() || `${category} Expense`;

            const origText = numpadSubmit.textContent;
            numpadSubmit.textContent = 'SAVING...';
            numpadSubmit.disabled = true;

            try {
              await ApiClient.expenses.add({
                id: 'exp-' + Math.random().toString(36).substr(2, 9),
                trip_id: TRIP_ID,
                amount: parsed.toFixed(2),
                category: category,
                description: desc,
                created_by: chargeTo
              });

              // Clear fields
              document.getElementById('expense-desc-input').value = '';
              currentEntry = '';
              renderEntry();
              numpadSubmit.textContent = '✓ SAVED';
              setTimeout(() => { numpadSubmit.textContent = origText; }, 1500);

              // Reload database records and refresh view
              await updateVaultUI();
            } catch (err) {
              console.error('Error submitting expense:', err);
              alert('Failed to save expense to database.');
              numpadSubmit.textContent = origText;
            } finally {
              numpadSubmit.disabled = false;
            }
          }
        }
      });
    }
  }

  async initGarageScripts() {
    const btnProfile = document.getElementById('garage-btn-profile');
    const btnTelemetry = document.getElementById('garage-btn-telemetry');
    const viewProfile = document.getElementById('garage-view-profile');
    const viewTelemetry = document.getElementById('garage-view-telemetry');

    const riderId = window.viewingRiderId || window.currentRiderId || 'rider-alex';
    const isOwnProfile = (riderId === (window.currentRiderId || 'rider-alex'));

    // Update sub-tab Profile button text based on profile owner
    if (btnProfile) {
      if (isOwnProfile) {
        btnProfile.textContent = 'MY PROFILE';
      } else {
        btnProfile.textContent = 'BACK TO MY PROFILE';
      }
    }

    // Show/hide profile edit and add-bike buttons
    const editBtn = document.getElementById('profile-edit-btn');
    const addBikeBtn = document.getElementById('add-bike-btn');
    const locationToggle = document.getElementById('locationToggle');

    if (isOwnProfile) {
      if (editBtn) editBtn.classList.remove('hidden');
      if (addBikeBtn) addBikeBtn.classList.remove('hidden');
      if (locationToggle) locationToggle.closest('.glass-panel')?.classList.remove('hidden');
    } else {
      if (editBtn) editBtn.classList.add('hidden');
      if (addBikeBtn) addBikeBtn.classList.add('hidden');
      if (locationToggle) locationToggle.closest('.glass-panel')?.classList.add('hidden');
    }

    // Fetch and populate profile dynamically from the backend MySQL DB
    try {
      const profile = await ApiClient.riders.getById(riderId);
      
      if (profile) {
        const nameEl = document.getElementById('profile-name');
        const phoneTextEl = document.querySelector('#profile-phone span:last-child');
        const locationTextEl = document.querySelector('#profile-location span:last-child');
        const aboutEl = document.getElementById('profile-about');
        const picEl = document.getElementById('profile-pic');
        const tierEl = document.getElementById('profile-tier');

        if (nameEl) nameEl.textContent = profile.name;
        if (picEl && profile.profile_pic) picEl.src = profile.profile_pic;
        if (tierEl) tierEl.textContent = `Alpha Rider • ${profile.tier} Tier`;
        if (phoneTextEl) phoneTextEl.textContent = profile.phone || 'Not Specified';
        if (locationTextEl) locationTextEl.textContent = profile.location || 'Not Specified';
        if (aboutEl) aboutEl.textContent = profile.aboutme || 'No description provided.';

        // Populate emergency contact details dynamically
        const emergencyNameEl = document.getElementById('profile-emergency-name');
        const emergencyRoleEl = document.getElementById('profile-emergency-role');
        const emergencyCallEl = document.getElementById('profile-emergency-call');

        if (emergencyNameEl) {
          emergencyNameEl.textContent = profile.emergency_contact_name || 'No Emergency Contact';
          emergencyNameEl.classList.remove('animate-pulse');
        }
        if (emergencyRoleEl) {
          emergencyRoleEl.textContent = profile.emergency_contact_phone ? `ICE Contact: ${profile.emergency_contact_phone}` : 'Not Configured';
        }
        if (emergencyCallEl) {
          if (profile.emergency_contact_phone) {
            emergencyCallEl.href = `tel:${profile.emergency_contact_phone}`;
            emergencyCallEl.classList.remove('pointer-events-none', 'opacity-50');
          } else {
            emergencyCallEl.removeAttribute('href');
            emergencyCallEl.classList.add('pointer-events-none', 'opacity-50');
          }
        }
      }
    } catch (error) {
      console.error('Error loading rider profile:', error);
    }

    // Bind Edit Profile button to open modal with current values
    if (editBtn) {
      const newEditBtn = editBtn.cloneNode(true);
      editBtn.parentNode.replaceChild(newEditBtn, editBtn);

      newEditBtn.addEventListener('click', async () => {
        try {
          const profile = await ApiClient.riders.getById(riderId);
          if (profile) {
            document.getElementById('edit-profile-name').value = profile.name || '';
            document.getElementById('edit-profile-pic').value = profile.profile_pic || '';
            document.getElementById('edit-profile-phone').value = profile.phone || '';
            document.getElementById('edit-profile-location').value = profile.location || '';
            document.getElementById('edit-profile-about').value = profile.aboutme || '';

            // Pre-populate picture preview if an existing pic is stored
            const preview = document.getElementById('edit-profile-pic-preview');
            const placeholder = document.getElementById('edit-profile-pic-placeholder');
            const labelEl = document.getElementById('edit-profile-pic-label');
            if (profile.profile_pic) {
              if (preview) { preview.src = profile.profile_pic; preview.classList.remove('hidden'); }
              if (placeholder) placeholder.classList.add('hidden');
              if (labelEl) labelEl.textContent = 'CHANGE PHOTO';
            } else {
              if (preview) { preview.src = ''; preview.classList.add('hidden'); }
              if (placeholder) placeholder.classList.remove('hidden');
              if (labelEl) labelEl.textContent = 'CHOOSE PHOTO';
            }
          }
          document.getElementById('edit-profile-modal')?.classList.remove('hidden');
        } catch (error) {
          console.error('Error opening profile edit modal:', error);
        }
      });
    }

    // Bind Passport button trigger
    const passportBtn = document.getElementById('profile-passport-btn');
    if (passportBtn) {
      const newPassportBtn = passportBtn.cloneNode(true);
      passportBtn.parentNode.replaceChild(newPassportBtn, passportBtn);

      newPassportBtn.addEventListener('click', async () => {
        try {
          const profile = await ApiClient.riders.getById(riderId);
          if (profile) {
            document.getElementById('passport-name').textContent = profile.name || '';
            document.getElementById('passport-pic').src = profile.profile_pic || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk5B_';
            document.getElementById('passport-tier').textContent = `Alpha Rider • ${profile.tier || 'PRO'} Tier`;
            document.getElementById('passport-phone').textContent = profile.phone || 'Not Specified';
            document.getElementById('passport-location').textContent = profile.location || 'Not Specified';
            
            // Fetch owner's primary bike
            const bikes = await ApiClient.bikes.getByOwner(riderId);
            const primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
            const bikeEl = document.getElementById('passport-bike');
            if (bikeEl) {
              bikeEl.textContent = primaryBike ? `${primaryBike.brand} ${primaryBike.model} (${primaryBike.year})` : 'No Machine Selected';
            }

            // Set dynamic technical reference IDs
            const upperId = riderId.replace('rider-', '').toUpperCase();
            document.getElementById('passport-ref-id').textContent = `Auth Ref: RH-${upperId}-GX901-T`;
            document.getElementById('passport-id-text').textContent = `ID: RH-${upperId}-8392`;

            // Show passport modal
            document.getElementById('passport-modal')?.classList.remove('hidden');
          }
        } catch (error) {
          console.error('Error loading passport details:', error);
        }
      });
    }

    // Bind Add Bike button trigger
    if (addBikeBtn) {
      const newAddBikeBtn = addBikeBtn.cloneNode(true);
      addBikeBtn.parentNode.replaceChild(newAddBikeBtn, addBikeBtn);

      newAddBikeBtn.addEventListener('click', () => {
        document.getElementById('add-bike-modal')?.classList.remove('hidden');
      });
    }

    const addBikeBtnTelemetry = document.getElementById('add-bike-btn-telemetry');
    if (addBikeBtnTelemetry) {
      const newAddBikeBtnTelemetry = addBikeBtnTelemetry.cloneNode(true);
      addBikeBtnTelemetry.parentNode.replaceChild(newAddBikeBtnTelemetry, addBikeBtnTelemetry);

      if (isOwnProfile) {
        newAddBikeBtnTelemetry.classList.remove('hidden');
        newAddBikeBtnTelemetry.addEventListener('click', () => {
          document.getElementById('add-bike-modal')?.classList.remove('hidden');
        });
      } else {
        newAddBikeBtnTelemetry.classList.add('hidden');
      }
    }


    // Fetch and render bikes dynamically in Profile View
    try {
      const bikes = await ApiClient.bikes.getByOwner(riderId);
      const bikesListEl = document.getElementById('garage-bikes-list');
      
      if (bikesListEl) {
        bikesListEl.innerHTML = '';
        
        bikes.forEach(bike => {
          const card = document.createElement('div');
          card.className = 'glass-panel rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 chrome-border';
          
          let actionButtonsHtml = '';
          if (isOwnProfile) {
            actionButtonsHtml = `
              <div class="flex items-center justify-between border-t border-white/5 pt-4">
                <div class="flex items-center gap-2">
                  <span class="font-label-caps text-[9px] opacity-65">PRIMARY</span>
                  <button class="w-10 h-5 rounded-full relative transition-colors duration-200 focus:outline-none ${bike.is_primary ? 'bg-primary' : 'bg-surface-variant'} primary-toggle-btn" 
                          data-id="${bike.id}" data-primary="${bike.is_primary}">
                    <span class="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${bike.is_primary ? 'translate-x-5' : 'translate-x-0'}"></span>
                  </button>
                </div>
                <button class="text-error font-label-caps text-[10px] hover:underline delete-bike-btn" data-id="${bike.id}">DELETE</button>
              </div>
            `;
          }

          card.innerHTML = `
            <div class="sm:col-span-5 relative min-h-[200px]">
              <img class="absolute inset-0 w-full h-full object-cover" src="${bike.photo || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39'}"/>
              <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent sm:bg-gradient-to-l"></div>
              <div class="absolute bottom-4 left-4">
                ${bike.is_primary ? `<span class="bg-primary text-background font-label-caps text-[8px] px-2 py-0.5 rounded border border-white/10 uppercase tracking-widest">Primary Ride</span>` : ''}
                <h3 class="font-headline-lg-mobile text-primary mt-1">${bike.brand}</h3>
                <p class="font-label-caps text-[10px] text-on-surface-variant">${bike.model} (${bike.year})</p>
              </div>
            </div>
            <div class="sm:col-span-7 p-6 flex flex-col justify-between">
              <div class="grid grid-cols-2 gap-2 text-xs font-label-caps text-on-surface-variant mb-4">
                <div>
                  <p class="opacity-50 text-[10px]">DISPLACEMENT</p>
                  <p class="text-primary font-medium text-sm mt-0.5">${bike.cc || 'N/A'}</p>
                </div>
                <div>
                  <p class="opacity-50 text-[10px]">ACTIVE MODE</p>
                  <p class="text-primary font-medium text-sm mt-0.5">${bike.mode || 'N/A'}</p>
                </div>
                <div class="col-span-2 mt-1">
                  <p class="opacity-50 text-[10px]">PACKAGE</p>
                  <p class="text-primary font-medium text-sm mt-0.5">${bike.package || 'N/A'}</p>
                </div>
              </div>
              ${actionButtonsHtml}
            </div>
          `;
          
          bikesListEl.appendChild(card);
        });

        // Add event listeners for primary toggles
        document.querySelectorAll('.primary-toggle-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const bikeId = btn.getAttribute('data-id');
            const isCurrentlyPrimary = btn.getAttribute('data-primary') === '1';
            
            if (!isCurrentlyPrimary) {
              try {
                await ApiClient.bikes.setPrimary(bikeId);
                this.handleRouting();
              } catch (err) {
                console.error('Error setting primary bike:', err);
              }
            }
          });
        });

        // Add event listeners for delete buttons
        document.querySelectorAll('.delete-bike-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const bikeId = btn.getAttribute('data-id');
            if (confirm('Are you sure you want to remove this bike from the garage?')) {
              try {
                await ApiClient.bikes.delete(bikeId);
                this.handleRouting();
              } catch (err) {
                console.error('Error deleting bike:', err);
              }
            }
          });
        });
      }

      // Update Asset Telemetry tab dynamically with primary bike details
      const primaryBike = bikes.find(b => b.is_primary === 1) || bikes[0];
      if (primaryBike) {
        const telBikeTitleEl = document.querySelector('#garage-view-telemetry h3');
        if (telBikeTitleEl) telBikeTitleEl.textContent = `Asset: ${primaryBike.brand} ${primaryBike.model}`;
        
        const telBikeImgEl = document.querySelector('#garage-view-telemetry img');
        if (telBikeImgEl && primaryBike.photo) {
          telBikeImgEl.src = primaryBike.photo;
          telBikeImgEl.alt = `${primaryBike.brand} ${primaryBike.model}`;
        }

        // Populate Current Ride section dynamically
        const currentRideSection = document.getElementById('current-ride-section');
        if (currentRideSection) {
          currentRideSection.classList.remove('hidden');
          
          document.getElementById('current-ride-name').textContent = primaryBike.brand || '';
          document.getElementById('current-ride-model-year').textContent = `${primaryBike.model || ''} (${primaryBike.year || ''})`;
          document.getElementById('current-ride-cc').textContent = primaryBike.cc || 'N/A';
          document.getElementById('current-ride-mode').textContent = primaryBike.mode || 'N/A';
          document.getElementById('current-ride-package').textContent = primaryBike.package || 'N/A';
          
          const currentRideImg = document.getElementById('current-ride-img');
          if (currentRideImg && primaryBike.photo) {
            currentRideImg.src = primaryBike.photo;
            currentRideImg.alt = `${primaryBike.brand} ${primaryBike.model}`;
          }

          // Load saved mileage from database
          const mileageEl = document.getElementById('current-ride-mileage');
          if (mileageEl) {
            mileageEl.textContent = primaryBike.odometer ? primaryBike.odometer.toLocaleString() + ' KM' : '0 KM';
          }

          // Wire LOG SERVICE button
          const logServiceBtn = document.getElementById('btn-log-service');
          if (logServiceBtn) {
            const newLogServiceBtn = logServiceBtn.cloneNode(true);
            logServiceBtn.parentNode.replaceChild(newLogServiceBtn, logServiceBtn);
            newLogServiceBtn.addEventListener('click', () => {
              // Set bike context in modal
              document.getElementById('log-service-bike-id').value = primaryBike.id;
              document.getElementById('log-service-modal-title').textContent = 'Log Service';
              document.getElementById('log-service-bike-name').textContent =
                `${primaryBike.brand} ${primaryBike.model} (${primaryBike.year})`;

              // Pre-fill today's date
              const today = new Date().toISOString().split('T')[0];
              document.getElementById('log-service-date').value = today;

              // Pre-fill mileage if saved in database
              if (primaryBike.odometer) document.getElementById('log-service-mileage').value = primaryBike.odometer;

              // Reset edit state
              const submitBtn = document.getElementById('log-service-submit-btn');
              delete submitBtn.dataset.editIdx;
              delete submitBtn.dataset.editLogId;
              submitBtn.textContent = 'Save Service Record';

              // Render existing history
              if (window.renderServiceHistory) window.renderServiceHistory(primaryBike.id);

              document.getElementById('log-service-modal')?.classList.remove('hidden');
            });
          }
        }
      } else {
        const currentRideSection = document.getElementById('current-ride-section');
        if (currentRideSection) {
          currentRideSection.classList.add('hidden');
        }
      }
    } catch (error) {
      console.error('Error loading garage bikes:', error);
    }

    if (btnProfile && btnTelemetry) {
      const newBtnProfile = btnProfile.cloneNode(true);
      btnProfile.parentNode.replaceChild(newBtnProfile, btnProfile);

      const newBtnTelemetry = btnTelemetry.cloneNode(true);
      btnTelemetry.parentNode.replaceChild(newBtnTelemetry, btnTelemetry);

      newBtnProfile.addEventListener('click', () => {
        if (!isOwnProfile) {
          window.viewingRiderId = null;
          this.handleRouting();
          return;
        }
        newBtnProfile.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background';
        newBtnTelemetry.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary';
        viewProfile.classList.remove('hidden');
        viewTelemetry.classList.add('hidden');
      });

      newBtnTelemetry.addEventListener('click', () => {
        newBtnTelemetry.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all bg-primary text-background';
        newBtnProfile.className = 'flex-1 py-2 rounded-full font-label-caps text-label-caps font-bold transition-all text-on-surface-variant hover:text-primary';
        viewProfile.classList.add('hidden');
        viewTelemetry.classList.remove('hidden');
      });
    }

    // Location Toggle
    const locationToggleBtn = document.getElementById('locationToggle');
    if (locationToggleBtn) {
      const newLocationToggle = locationToggleBtn.cloneNode(true);
      locationToggleBtn.parentNode.replaceChild(newLocationToggle, locationToggleBtn);

      const circle = newLocationToggle.querySelector('span');
      let isActive = false;
      newLocationToggle.addEventListener('click', () => {
        isActive = !isActive;
        if (isActive) {
          newLocationToggle.classList.remove('bg-surface-variant');
          newLocationToggle.classList.add('bg-primary');
          circle.classList.add('translate-x-5');
          circle.classList.remove('bg-white');
          circle.classList.add('bg-background');
        } else {
          newLocationToggle.classList.add('bg-surface-variant');
          newLocationToggle.classList.remove('bg-primary');
          circle.classList.remove('translate-x-5');
          circle.classList.add('bg-white');
          circle.classList.remove('bg-background');
        }
      });
    }

    // SOS Trigger
    const sosTrigger = document.getElementById('sos-trigger-card');
    const sosBar = document.getElementById('sos-progress-bar');
    let timer;
    if (sosTrigger && sosBar) {
      sosTrigger.addEventListener('mousedown', () => {
        sosTrigger.classList.add('scale-95');
        sosBar.style.width = '100%';
        timer = setTimeout(() => {
          alert('EMERGENCY SOS SIGNAL TRANSMITTED TO AUTHORITIES!');
          sosBar.style.width = '0';
          sosTrigger.classList.remove('scale-95');
        }, 3000);
      });

      const cancelSOS = () => {
        sosTrigger.classList.remove('scale-95');
        sosBar.style.width = '0';
        clearTimeout(timer);
      };

      sosTrigger.addEventListener('mouseup', cancelSOS);
      sosTrigger.addEventListener('mouseleave', cancelSOS);
    }
  }

  async initSettingsScripts() {
    const riderId = window.currentRiderId || 'rider-alex';
    
    // Load existing details from DB
    try {
      const profile = await ApiClient.riders.getById(riderId);
      if (profile) {
        document.getElementById('settings-ice-name').value = profile.emergency_contact_name || '';
        document.getElementById('settings-ice-phone').value = profile.emergency_contact_phone || '';
      }
    } catch (err) {
      console.error('Error loading emergency contacts in settings:', err);
    }
    
    // Handle form submit
    const form = document.getElementById('settings-emergency-form');
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById('settings-save-btn');
        const origText = saveBtn.textContent;
        saveBtn.textContent = 'SAVING...';
        saveBtn.disabled = true;
        
        const iceName = document.getElementById('settings-ice-name').value;
        const icePhone = document.getElementById('settings-ice-phone').value;
        
        try {
          const profile = await ApiClient.riders.getById(riderId);
          await ApiClient.riders.update(riderId, {
            ...profile,
            emergency_contact_name: iceName,
            emergency_contact_phone: icePhone
          });
          
          saveBtn.textContent = '✓ UPDATED';
          setTimeout(() => {
            saveBtn.textContent = origText;
            saveBtn.disabled = false;
          }, 1500);
        } catch (err) {
          console.error('Error saving emergency contact:', err);
          alert('Failed to save settings.');
          saveBtn.textContent = origText;
          saveBtn.disabled = false;
        }
      });
    }
    
    // Handle logout button
    const logoutBtn = document.getElementById('settings-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout? This will terminate your session.')) {
          window.currentRiderId = null;
          window.location.hash = '#/auth';
        }
      });
    }
  }

  async initDocumentsScripts() {
    this.applyGlassTiltEffects();

    const riderId = window.currentRiderId || 'rider-alex';

    const uploadSidebar = document.getElementById('doc-upload-sidebar');
    const galleryContainer = document.getElementById('doc-gallery-container');
    const openUploadBtn = document.getElementById('btn-open-upload-doc');
    const closeUploadBtn = document.getElementById('btn-close-upload-doc');

    const fileInput = document.getElementById('doc-file-input');
    const fileDataInput = document.getElementById('doc-file-data');
    const fileNameInput = document.getElementById('doc-file-name');

    const previewContainer = document.getElementById('doc-preview-container');
    const previewImg = document.getElementById('doc-file-preview-img');
    const previewIcon = document.getElementById('doc-file-preview-icon');
    const fileNameTxt = document.getElementById('doc-file-name-txt');
    const fileSizeTxt = document.getElementById('doc-file-size-txt');
    const removeFileBtn = document.getElementById('doc-file-remove-btn');
    const docDropzone = document.getElementById('doc-dropzone');

    const lightboxModal = document.getElementById('doc-lightbox-modal');
    const lightboxImg = document.getElementById('doc-lightbox-img');
    const lightboxPdf = document.getElementById('doc-lightbox-pdf');
    const lightboxTitle = document.getElementById('doc-lightbox-title');
    const lightboxClose = document.getElementById('doc-lightbox-close');

    // Helper: category icon mapping
    const getDocIcon = (type) => {
      const map = {
        'License': 'badge',
        'Insurance': 'verified_user',
        'Bike Book': 'menu_book'
      };
      return map[type] || 'description';
    };

    // Toggle Sidebar
    const toggleUploadPanel = (show) => {
      if (show) {
        uploadSidebar?.classList.remove('hidden');
        galleryContainer?.classList.remove('lg:col-span-12');
        galleryContainer?.classList.add('lg:col-span-8');
        openUploadBtn?.classList.add('opacity-50', 'pointer-events-none');
      } else {
        uploadSidebar?.classList.add('hidden');
        galleryContainer?.classList.remove('lg:col-span-8');
        galleryContainer?.classList.add('lg:col-span-12');
        openUploadBtn?.classList.remove('opacity-50', 'pointer-events-none');
      }
    };

    openUploadBtn?.addEventListener('click', () => toggleUploadPanel(true));
    closeUploadBtn?.addEventListener('click', () => toggleUploadPanel(false));

    // Handle file selection
    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be under 5 MB.');
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const base64Data = ev.target.result;
        if (fileDataInput) fileDataInput.value = base64Data;
        if (fileNameInput) fileNameInput.value = file.name;

        // Populate preview
        if (fileNameTxt) fileNameTxt.textContent = file.name;
        if (fileSizeTxt) fileSizeTxt.textContent = (file.size / 1024).toFixed(1) + ' KB';

        if (file.type.startsWith('image/')) {
          if (previewImg) {
            previewImg.src = base64Data;
            previewImg.classList.remove('hidden');
          }
          previewIcon?.classList.add('hidden');
        } else {
          previewImg?.classList.add('hidden');
          previewIcon?.classList.remove('hidden');
        }

        previewContainer?.classList.remove('hidden');
        docDropzone?.classList.add('hidden');
      };
      reader.readAsDataURL(file);
    });

    // Remove file selection
    const resetFileWidget = () => {
      if (fileInput) fileInput.value = '';
      if (fileDataInput) fileDataInput.value = '';
      if (fileNameInput) fileNameInput.value = '';
      previewContainer?.classList.add('hidden');
      docDropzone?.classList.remove('hidden');
    };

    removeFileBtn?.addEventListener('click', resetFileWidget);

    // Form Submit
    document.getElementById('add-document-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('doc-title').value.trim();
      const type = document.getElementById('doc-type').value;
      const fileData = fileDataInput ? fileDataInput.value : '';
      const fileName = fileNameInput ? fileNameInput.value : '';

      if (!title || !fileData) {
        alert('Please select a document file copy.');
        return;
      }

      try {
        const id = 'doc-' + Math.random().toString(36).substr(2, 9);
        await ApiClient.documents.create({
          id,
          rider_id: riderId,
          type,
          title,
          file_data: fileData,
          file_name: fileName
        });

        // Reset and hide form panel
        document.getElementById('add-document-form').reset();
        resetFileWidget();
        toggleUploadPanel(false);

        // Reload document gallery
        await renderGallery();
      } catch (err) {
        console.error('Failed to save document:', err);
        alert('Failed to save document.');
      }
    });

    // Render documents list
    const renderGallery = async () => {
      if (!galleryContainer) return;
      try {
        const docs = await ApiClient.documents.getByRider(riderId);
        if (docs.length === 0) {
          galleryContainer.innerHTML = `
            <div class="sm:col-span-2 md:col-span-3 text-center py-24 opacity-40">
              <span class="material-symbols-outlined text-5xl block mb-3">folder_open</span>
              <p class="font-label-caps text-[11px] tracking-widest uppercase">No secured documents found in locker.</p>
            </div>`;
          return;
        }

        galleryContainer.innerHTML = docs.map(doc => {
          const uploadedDate = doc.uploaded_at ? new Date(doc.uploaded_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
          
          return `
            <div class="glass-card rounded-xl overflow-hidden chrome-border flex flex-col justify-between group h-[220px] relative">
              <!-- Specular Highlight -->
              <div class="absolute inset-0 pointer-events-none specular-highlight rounded-xl"></div>
              
              <div class="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div class="flex items-start justify-between mb-3">
                    <div class="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <span class="material-symbols-outlined text-primary text-[20px]">${getDocIcon(doc.type)}</span>
                    </div>
                    <span class="bg-surface-container font-label-caps text-[8px] text-outline px-2 py-0.5 rounded border border-white/5 tracking-wider uppercase">${doc.type}</span>
                  </div>
                  <h3 class="font-headline-lg-mobile text-primary text-sm font-bold truncate">${doc.title}</h3>
                  <p class="font-label-caps text-[8px] text-outline mt-1 uppercase truncate">${doc.file_name || 'secured_copy.jpg'}</p>
                </div>
                
                <div class="border-t border-white/5 pt-3 mt-4 flex items-center justify-between">
                  <span class="font-label-caps text-[8px] text-outline/50 uppercase">${uploadedDate}</span>
                  <div class="flex gap-2">
                    <button class="px-2.5 py-1 rounded bg-surface-container-high border border-white/10 font-label-caps text-[8px] text-primary hover:bg-surface-bright transition-colors view-doc-btn" data-id="${doc.id}">
                      VIEW
                    </button>
                    <button class="px-2.5 py-1 rounded bg-error/10 border border-error/20 font-label-caps text-[8px] text-error hover:bg-error/20 transition-colors delete-doc-btn" data-id="${doc.id}">
                      DELETE
                    </button>
                  </div>
                </div>
              </div>
            </div>`;
        }).join('');

        // Wire click handlers for view buttons
        galleryContainer.querySelectorAll('.view-doc-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const doc = docs.find(d => d.id === id);
            if (!doc) return;

            if (lightboxTitle) lightboxTitle.textContent = doc.title;

            const isPdf = doc.file_name?.toLowerCase().endsWith('.pdf') || doc.file_data?.startsWith('data:application/pdf');

            if (isPdf) {
              if (lightboxPdf) {
                lightboxPdf.src = doc.file_data;
                lightboxPdf.classList.remove('hidden');
              }
              lightboxImg?.classList.add('hidden');
            } else {
              if (lightboxImg) {
                lightboxImg.src = doc.file_data;
                lightboxImg.classList.remove('hidden');
              }
              lightboxPdf?.classList.add('hidden');
            }

            lightboxModal?.classList.remove('hidden');
          });
        });

        // Wire click handlers for delete buttons
        galleryContainer.querySelectorAll('.delete-doc-btn').forEach(btn => {
          btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            if (confirm('Permanently delete this document from secure storage?')) {
              try {
                await ApiClient.documents.delete(id);
                await renderGallery();
              } catch (err) {
                console.error('Failed to delete document:', err);
              }
            }
          });
        });

      } catch (err) {
        console.error('Failed to render document gallery:', err);
        if (galleryContainer) {
          galleryContainer.innerHTML = `
            <div class="sm:col-span-2 md:col-span-3 text-center py-24 text-error">
              <span class="material-symbols-outlined text-5xl block mb-3">error</span>
              <p class="font-label-caps text-[11px] tracking-widest uppercase">Failed to load documents from database.</p>
            </div>`;
        }
      }
    };

    // Close Lightbox modal
    lightboxClose?.addEventListener('click', () => {
      lightboxModal?.classList.add('hidden');
      if (lightboxImg) lightboxImg.src = '';
      if (lightboxPdf) lightboxPdf.src = '';
    });

    lightboxModal?.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.add('hidden');
        if (lightboxImg) lightboxImg.src = '';
        if (lightboxPdf) lightboxPdf.src = '';
      }
    });

    // Initial load
    await renderGallery();
  }

  initNetworksScripts() {
    this.applyGlassTiltEffects();

    // 1. Populate active V2V Mesh peers list
    const meshList = document.getElementById('mesh-nodes-list');
    const meshActiveCount = document.getElementById('mesh-active-count');
    if (meshList) {
      meshList.innerHTML = '';
      const members = window.activeTripMembers || [];
      if (meshActiveCount) {
        meshActiveCount.textContent = `${members.length} ACTIVE PEER${members.length !== 1 ? 'S' : ''}`;
      }

      if (members.length === 0) {
        const fallback = document.createElement('div');
        fallback.className = 'col-span-2 text-center py-8 opacity-40 font-label-caps text-[10px] tracking-widest';
        fallback.textContent = 'NO ACTIVE MESH PEERS DETECTED';
        meshList.appendChild(fallback);
      } else {
        members.forEach((member, index) => {
          const card = document.createElement('div');
          card.className = 'glass-panel p-4 rounded-xl flex items-center justify-between border border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all';
          
          const details = document.createElement('div');
          details.className = 'flex items-center gap-3';
          
          const avatar = document.createElement('div');
          avatar.className = 'w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center flex-shrink-0 bg-primary/5';
          const icon = document.createElement('span');
          icon.className = 'material-symbols-outlined text-primary text-lg';
          icon.textContent = 'person';
          avatar.appendChild(icon);
          
          const textInfo = document.createElement('div');
          const nameEl = document.createElement('p');
          nameEl.className = 'font-headline-lg-mobile text-primary text-sm font-bold';
          nameEl.textContent = member.name;
          
          const statusEl = document.createElement('p');
          statusEl.className = 'font-label-caps text-[8px] text-outline mt-0.5';
          statusEl.textContent = `V2V LINK ACTIVE · PING: ${Math.floor(12 + Math.random() * 20)}ms`;
          
          textInfo.appendChild(nameEl);
          textInfo.appendChild(statusEl);
          details.appendChild(avatar);
          details.appendChild(textInfo);
          
          const actionDiv = document.createElement('div');
          const pingBtn = document.createElement('button');
          pingBtn.className = 'bg-primary/10 border border-primary/20 text-primary font-label-caps text-[8px] font-bold px-3 py-1.5 rounded hover:bg-primary hover:text-background transition-colors active:scale-95';
          pingBtn.textContent = 'PING NODE';
          
          pingBtn.addEventListener('click', () => {
            pingBtn.textContent = 'PINGING...';
            pingBtn.disabled = true;
            statusEl.textContent = 'V2V LINK ACTIVE · SENDING PACKET...';
            statusEl.classList.add('animate-pulse');
            
            setTimeout(() => {
              const latency = Math.floor(8 + Math.random() * 30);
              statusEl.textContent = `V2V LINK ACTIVE · PING: ${latency}ms [NOMINAL]`;
              statusEl.classList.remove('animate-pulse');
              pingBtn.textContent = 'PING NODE';
              pingBtn.disabled = false;
              window.showToast(`Node ${member.name} pinged in ${latency}ms.`, 'success');
            }, 1200);
          });
          
          actionDiv.appendChild(pingBtn);
          card.appendChild(details);
          card.appendChild(actionDiv);
          meshList.appendChild(card);
        });
      }
    }

    // 2. Satellite Sync Link Interactions
    const syncBtn = document.getElementById('sat-sync-btn');
    const logsPanel = document.getElementById('sat-sync-logs');
    const lastSyncLabel = document.getElementById('sat-last-sync');
    if (syncBtn && logsPanel) {
      syncBtn.addEventListener('click', () => {
        syncBtn.textContent = 'SYNCING EXPEDITION DATA...';
        syncBtn.disabled = true;
        
        logsPanel.innerHTML = '';
        const writeLog = (text, type = 'normal') => {
          const p = document.createElement('p');
          p.textContent = `> ${text}`;
          if (type === 'success') p.className = 'text-green-500/80';
          else if (type === 'warn') p.className = 'text-yellow-500/80';
          else p.className = 'text-primary/60';
          logsPanel.appendChild(p);
          logsPanel.scrollTop = logsPanel.scrollHeight;
        };
        
        writeLog('INITIATING TELEMETRY SYNC PROTOCOL...');
        
        setTimeout(() => {
          writeLog('RESOLVING ORBITAL BEACON ACCESS KEYS...');
        }, 800);
        
        setTimeout(() => {
          writeLog('SATELLITE DOWNLINK ACQUIRED - BD: 9.6 kbps', 'success');
        }, 1600);
        
        setTimeout(() => {
          writeLog('DOWNLOADING ENCRYPTED PIT STOP DATABASES...');
        }, 2400);
        
        setTimeout(() => {
          writeLog('UPLOADING LOCAL GPS TRAJECTORY TRACKS...');
        }, 3200);
        
        setTimeout(() => {
          writeLog('SYNC PROTOCOL COMPLETE. 124KB TRANSMITTED.', 'success');
          if (lastSyncLabel) {
            const now = new Date();
            lastSyncLabel.textContent = `LAST SYNC: ${now.toLocaleTimeString()}`;
          }
          syncBtn.textContent = 'SYNC TELEMETRY DATA';
          syncBtn.disabled = false;
          window.showToast('Satellite telemetry database synchronized.', 'success');
        }, 4000);
      });
    }

    // 3. Cellular speed test and band selection
    const speedTestBtn = document.getElementById('cell-speedtest-btn');
    const speedVal = document.getElementById('cell-speed-value');
    if (speedTestBtn && speedVal) {
      speedTestBtn.addEventListener('click', () => {
        speedTestBtn.disabled = true;
        speedTestBtn.textContent = 'TESTING...';
        
        let current = 0;
        const target = parseFloat((40 + Math.random() * 100).toFixed(1));
        const duration = 2000;
        const interval = 50;
        const steps = duration / interval;
        const increment = target / steps;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
            speedTestBtn.disabled = false;
            speedTestBtn.textContent = 'SPEED TEST';
            window.showToast(`Cellular speed test completed: ${target} Mbps`, 'success');
          }
          speedVal.textContent = current.toFixed(1);
        }, interval);
      });
    }

    const bandLabel = document.getElementById('cell-band-label');
    const btnB3 = document.getElementById('cell-band-b3');
    const btnB20 = document.getElementById('cell-band-b20');
    const btnN78 = document.getElementById('cell-band-n78');
    
    if (bandLabel && btnB3 && btnB20 && btnN78) {
      const resetBandBtns = () => {
        [btnB3, btnB20, btnN78].forEach(btn => {
          btn.className = 'py-1.5 bg-surface-container/60 text-primary font-label-caps text-[8px] font-bold rounded border border-white/5 active:scale-95 transition-all';
        });
      };
      
      btnB3.addEventListener('click', () => {
        resetBandBtns();
        btnB3.className = 'py-1.5 bg-primary text-background font-label-caps text-[8px] font-bold rounded border border-primary/20 active:scale-95 transition-all';
        bandLabel.textContent = 'Band 3 (1800MHz)';
        window.showToast('Switched cellular frequency to LTE Band 3.', 'success');
      });

      btnB20.addEventListener('click', () => {
        resetBandBtns();
        btnB20.className = 'py-1.5 bg-primary text-background font-label-caps text-[8px] font-bold rounded border border-primary/20 active:scale-95 transition-all';
        bandLabel.textContent = 'Band 20 (800MHz)';
        window.showToast('Switched cellular frequency to LTE Band 20.', 'success');
      });

      btnN78.addEventListener('click', () => {
        resetBandBtns();
        btnN78.className = 'py-1.5 bg-primary text-background font-label-caps text-[8px] font-bold rounded border border-primary/20 active:scale-95 transition-all';
        bandLabel.textContent = '5G n78 (3500MHz)';
        window.showToast('Switched cellular frequency to 5G Band n78.', 'success');
      });
    }

    // 4. Bluetooth intercom mesh slider
    const intercomSlider = document.getElementById('intercom-channel-slider');
    const intercomVal = document.getElementById('intercom-channel-val');
    if (intercomSlider && intercomVal) {
      intercomSlider.addEventListener('input', () => {
        intercomVal.textContent = `CHANNEL ${intercomSlider.value}`;
      });
    }
  }

  applyGlassTiltEffects() {
    document.querySelectorAll('.glass-panel').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        
        // Subtle tilt effect
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
      });
    });
  }
}

export const router = new Router();
