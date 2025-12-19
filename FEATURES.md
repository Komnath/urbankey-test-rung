# UrbanKey - Feature Documentation

## 🎯 Overview

UrbanKey is a comprehensive real estate agency CRM platform with a dashboard-first approach. This document outlines all implemented features across the application.

---

## 📊 Dashboard - Mission Control

### Smart Mission Control Dashboard
The central command center providing a unified view of all operations.

**Location:** `/dashboard`

#### Features:
- **Unified Overview Cards**
  - Listings summary (total, available, reserved, rented, sold)
  - Leads overview (new, contacted, viewing, offer, closed)
  - Deals tracking (active, closed, revenue)
  - Contracts monitoring (active, expiring)
  - Partner network summary (total, active, referrals)

- **Quick Insights**
  - Active listings count
  - Average listing price
  - Contracts expiring next month
  - Fastest-closing area identification

- **Dynamic Analytics Widgets**
  - Customizable dashboard layout
  - Real-time data updates
  - Interactive charts and visualizations

---

## 📈 Performance Intelligence

### Agent Performance Analytics
Comprehensive analytics to help agents improve using real data.

**Features:**
- **Close Rate Tracking**
  - Percentage of deals closed per agent
  - Comparison across team members
  - Historical trends

- **Response Speed Metrics**
  - Average response time to leads
  - Measured in hours
  - Performance benchmarks

- **Viewing to Deal Conversion**
  - Conversion rate from viewings to closed deals
  - Identifies most effective agents

- **Area Strength Analysis**
  - Which zones each agent performs best in
  - Deal count per area
  - Close rate by location

- **Listing Quality Scores**
  - Photo quality assessment
  - Completeness metrics
  - Time-on-market analysis
  - Score range: 0-100

**Visualization:**
- Bar charts comparing agent performance
- Detailed breakdown per agent
- Top performing areas highlighted

---

## 🏘️ Market & Pricing Intelligence

### Real-time Market Insights
Stay competitive with up-to-date market data.

**Features:**
- **Area Insights**
  - Supply vs. demand by area
  - Real-time market conditions
  - Visual supply/demand charts

- **Demand Trends**
  - "Heating Up" - increasing demand
  - "Stable" - steady market
  - "Cooling Down" - decreasing demand
  - Color-coded indicators

- **Price Benchmarks**
  - Minimum, median, and maximum prices per area
  - Market comparison tools
  - Price range visualization

- **Price Movement Tracking**
  - Percentage change over time
  - Historical price trends
  - Line charts showing price evolution

- **Days on Market**
  - Average listing duration
  - Market velocity metrics

**Visualization:**
- Line charts for supply/demand trends
- Price movement graphs
- Area comparison tables

---

## 💰 Deal Funnel Analytics

### Visual Pipeline Management
Track deals from lead to close with bottleneck detection.

**Pipeline Stages:**
1. **New Lead** - Initial contact
2. **Contacted** - First response made
3. **Viewing** - Property viewing scheduled
4. **Offer** - Offer submitted
5. **Closed** - Deal completed

**Features:**
- **Visual Funnel Chart**
  - Bar chart showing count at each stage
  - Percentage conversion rates
  - Drop-off visualization

- **Bottleneck Detection**
  - Identifies where deals drop off
  - Highlights problematic stages
  - Shows drop-off percentages
  - Color-coded warnings (red for high drop-off)

- **Conversion Metrics**
  - Stage-to-stage conversion rates
  - Overall funnel efficiency
  - Historical comparison

---

## 💵 Price Competitiveness Index

### AI-Powered Pricing Analysis
Ensure listings are competitively priced.

**Features:**
- **Price Comparison**
  - List price vs. offer price
  - Price difference calculation
  - Percentage variance

- **Competitiveness Labels**
  - **Overpriced** - Red indicator
  - **Slightly High** - Orange indicator
  - **Market Fit** - Green indicator
  - **Slightly Low** - Yellow indicator
  - **Underpriced** - Blue indicator

- **Win Probability**
  - AI-calculated probability of closing
  - Based on price competitiveness
  - Historical data analysis

- **Negotiation Zone**
  - Suggested minimum price
  - Suggested maximum price
  - Optimal negotiation range

**Display:**
- Color-coded badges for each listing
- Detailed breakdown per deal
- Link to listing details

---

## 🏠 Listing Management

### Comprehensive Listing System

**Location:** `/listings`

#### Listing Overview (`/listings`)
- **Table View**
  - Thumbnail images
  - Listing title
  - Project name
  - Size (sqm)
  - Bedrooms / Bathrooms
  - Price
  - Status badge (color-coded)
  - Assigned agent
  - Last updated date

- **Search Functionality**
  - Search by project name
  - Search by unit code
  - Real-time filtering

- **Advanced Filters**
  - Status filter (Available, Reserved, Rented, Sold)
  - Property type (Condo, House, Townhome, Land, Office)
  - Price range (min/max)
  - Bedrooms (1-5+)

- **Pagination**
  - Previous/Next navigation
  - Items per page control
  - Total count display

#### Listing Details (`/listings/[id]`)
Comprehensive listing information with all sections:

**Section A: Basic Information**
- Property / Project Name
- Property Type
- Unit Size (sqm)
- Bedrooms / Bathrooms
- Floor & Tower
- View / Facing direction
- Ownership Type (Freehold, Leasehold, Thai, Foreign quota)
- Listing Category (For Rent, For Sale, Both)
- Price
- Price per sqm (computed)
- Rental Terms (Deposit, Advance payment, Minimum contract)

**Section B: Interior Details**
- Furnishing level (Fully/Partially/Unfurnished)
- Furniture list (Bed, Sofa, Dining set, Wardrobe)
- Appliances list (TV, Fridge, Microwave, Stove & Hood, Washing machine, Water heater)
- Interior specs:
  - Flooring type
  - Built-in cabinets (yes/no)
  - Balcony size
  - Number of air-conditioners

**Section C: Project Facilities**
- Checkbox list of available facilities:
  - Swimming pool
  - Gym / Fitness
  - Co-working space
  - Lounge / Library
  - Security 24/7
  - CCTV
  - Access card system
  - Parking
  - Garden / Playground
  - Shuttle service
  - Convenience store in project
  - Pet-friendly

**Section D: Location & Surroundings**
- Full address (Street, Sub-district, District, Province, Postcode)
- Map preview placeholder
- Nearby transport (BTS/MRT/Expressway)
- Nearby amenities (Malls, schools, hospitals, parks, offices)

**Section E: Photos & Media**
- Photo grid display
- Upload photos functionality
- Drag to reorder (UI ready)
- Delete photos option

**Section F: Documents**
- Document list with:
  - Title deed
  - Floor plan
  - Project brochure
  - Contract template
- Download functionality
- Replace document option
- Upload new documents

**Section G: Notes & Activity Timeline**
- **Notes Tab:**
  - Add internal notes
  - List of notes with author and date
  - Chronological display

- **Activity Timeline Tab:**
  - Status changes
  - Price updates
  - Photo updates
  - Note additions
  - All activities with timestamps

**Action Buttons:**
- Edit listing
- Share listing
- Export PDF
- Add Note
- Status dropdown

#### Add New Listing (`/listings/new`)
Multi-step form with 6 sections:

1. **Basic Info**
   - Listing title
   - Project name
   - Property type
   - Size, bedrooms, bathrooms
   - Floor, tower, view, facing
   - Ownership type
   - Listing category
   - Price
   - Rental terms (if applicable)

2. **Interior Details**
   - Furnishing level
   - Furniture checkboxes
   - Appliances checkboxes
   - Flooring type
   - Built-in cabinets
   - Balcony size
   - Air conditioners count

3. **Project Facilities**
   - Facility checkboxes
   - Pet-friendly option

4. **Location & Surroundings**
   - Address fields
   - Nearby transport (textarea)
   - Nearby amenities (textarea)

5. **Photos**
   - Photo upload grid
   - Reorder functionality

6. **Documents**
   - Document upload
   - File management

**Form Actions:**
- Save Draft
- Publish Listing
- Cancel
- Step navigation (Previous/Next)

---

## 👥 Client Management

### Comprehensive Client Profiles

**Location:** `/clients`

#### Client List (`/clients`)
- **Client Cards**
  - Full name
  - Client type (Buyer, Renter, Seller, Landlord, Investor)
  - Contact information (phone, email, Line ID)
  - Budget range
  - Assigned agent
  - Deal stage badge
  - Tags
  - Click to view details

- **Search & Filters**
  - Search by name, email, phone
  - Filter by client type
  - Filter by deal stage
  - Filter by assigned agent

#### Client Details (`/clients/[id]`)

**1. Client Profile & Basic Info**
- Full name
- Contact info:
  - Phone
  - Email
  - Line ID
- Client type
- Budget range (min/max)
- Desired move-in timeline
- Preferred contact time
- Tags (expat, urgent, family, Japanese, etc.)
- Free-form notes field

**2. Requirements & Preferences**
- Desired property type (multi-select)
- Preferred areas (multi-select)
- Minimum size (sqm)
- Bedrooms / bathrooms preferred
- Furnishing preference
- Must-have features:
  - Pet friendly
  - Balcony
  - Near BTS/MRT
  - High floor / corner unit
  - Gym / pool / co-working
- Deal preferences:
  - Rent / Buy / Both
  - Maximum budget
  - Minimum contract for renters

**3. Client Activity Timeline**
Chronological record of all actions:
- Calls
- Messages
- Listings shared
- Viewings booked
- Price negotiations
- Notes added
- Status updates
- Document uploads
- Task creation

**Features:**
- Auto-saved activities
- Timestamp for each action
- User attribution
- Activity type icons
- Chronological sorting

**4. Communication Log**
Centralized communication record:
- **Manual Log Entry**
  - Call logs
  - Message logs
  - Email copies
  - Line chat screenshots (upload)
- **Communication Types:**
  - Call (Inbound/Outbound)
  - Message
  - Email
  - Line
  - Other
- **Status Tracking:**
  - Contacted
  - No Response
  - Follow-up Pending
- **Follow-up Reminders**
  - Date setting
  - Note attachment

**5. Saved Listings & Favorites**
- "Favorited" listings
- "Viewed" listings
- Share history (which agent sent what)
- Notes per listing:
  - What client liked
  - What client disliked
  - Dislike reasons
- Link to listing details

**6. Scheduled Viewings**
- Viewing date/time
- Property name + unit code
- Meeting location
- Assigned agent
- Status:
  - Upcoming
  - Completed
  - No-show
  - Cancelled
- Summary note after viewing
- Calendar view (future enhancement)

**7. Deal Status & Pipeline**
Pipeline stages:
- **New** - Initial contact
- **Qualified** - Requirements confirmed
- **Viewing Scheduled** - Appointments set
- **Offer Made** - Offer submitted
- **Negotiation** - In negotiation
- **Closed (Won)** - Deal completed
- **Lost** - Deal lost (with reason)

**Features:**
- Manual stage updates
- Visual pipeline tracker
- Lost reason tracking
- Stage history

**8. Documents & Files**
Central storage per client:
- **Categories:**
  - Passport / ID
  - Proof of income
  - Employment letter
  - Rental applications
  - Offer forms
  - Signed contracts
  - Deposit payment slips
  - Other
- **Features:**
  - File upload
  - File type display
  - File size display
  - Download functionality
  - Organized by category
  - Upload date tracking
  - Uploader attribution

**9. Tasks & Follow-ups**
Client-specific task management:
- Task creation
- Task types:
  - "Send listings"
  - "Call back at [time]"
  - "Prepare contract draft"
  - "Confirm viewing"
  - Custom tasks
- **Task Properties:**
  - Title
  - Description
  - Due date
  - Priority (Low, Medium, High, Urgent)
  - Status (Pending, In Progress, Completed, Cancelled)
  - Assigned to
  - Reminder alerts
  - Completion date

**10. Client Source Tracking**
Marketing performance analysis:
- Source types:
  - Facebook ads
  - Line OA
  - Website
  - Referral
  - Walk-in
  - Marketplace site
  - Other
- Source details field
- Analytics integration (future)

**11. Co-Agent & Partner Collaboration**
Multi-agent client management:
- Primary agent assignment
- Supporting agents list
- Co-broker notes
- Commission split rules:
  - Primary agent percentage
  - Supporting agent percentages
- Collaboration logs
- Shared access permissions

**12. Export & Sharing**
- Export client profile as PDF
- Export client data as CSV
- Share listings to client via link
- Share viewing schedule
- Email client reports

---

## 📅 After-Sales Analytics

### Property Lifecycle Management
Monitor properties beyond the initial sale/rental.

**Features:**
- **Rent & Utility Monitoring**
  - Total monthly rent tracking
  - Paid rent amount
  - Pending rent amount
  - Payment calendar
  - Late payment tracking
  - Payment status indicators

- **Contract Lifecycle**
  - Active contracts count
  - Contract start/end dates
  - Renewal probability calculation
  - Expiration timeline
  - Contracts expiring this month
  - Contracts expiring next month

- **Vacancy Forecast**
  - Predictive analytics by month
  - Vacancy projections
  - Bar chart visualization
  - Planning tool for agents

- **Maintenance & Cost Tracking**
  - Total maintenance issues
  - Issue categorization
  - Expense logging per unit
  - Total expenses tracking
  - Deposit and remaining balance

**Visualization:**
- Summary cards with key metrics
- Vacancy forecast bar chart
- Payment status indicators

---

## 🤝 Partner Network Analytics

### Co-Agent Performance Tracking
Manage and analyze partner relationships.

**Features:**
- **Partner Scorecard**
  - Reliability score (0-100%)
  - Response time (hours)
  - Referral success rate (%)
  - Deals referred count
  - Deals received count
  - Total commission earned
  - Average time to close (days)
  - Last interaction date

- **AI Partner Recommendations**
  - Best partners for specific areas
  - "Connect with Agent X for [Area] zone"
  - High reliability partners highlighted
  - Fast response time indicators

- **Collaboration Insights**
  - Deals referred in/out count
  - Commission split analytics
  - Time-to-close comparison:
    - Co-agent deals vs. in-house deals
  - Performance metrics

- **Specialization Tracking**
  - Areas each partner specializes in
  - Zone expertise mapping
  - Success rate by area

**Display:**
- Partner list with scorecards
- Visual reliability indicators
- Top partners highlighted
- AI recommendation cards

---

## 🎨 Design System

### Brand Colors
- **Primary Navy:** `#1E2A38` - Main background, nav, titles
- **Accent Gold:** `#D4A45F` - Primary buttons, highlights, badges
- **Coal Grey:** `#2F343A` - Text, borders, secondary backgrounds
- **White:** `#FFFFFF` - Main content background, cards

### UI Guidelines
- Modern, clean "premium SaaS" aesthetic
- Plenty of whitespace
- Clear visual hierarchy
- Rounded cards
- Light shadows
- Consistent spacing
- Responsive design foundation

### Components
- Reusable component library
- Consistent styling
- TypeScript type safety
- Accessible markup

---

## 🔧 Technical Features

### Data Management
- **TypeScript Types**
  - Full type definitions for all entities
  - Type-safe data structures
  - Interface definitions

- **Dummy Data**
  - Sample listings (5+)
  - Sample clients (3+)
  - Sample analytics data
  - Sample partners
  - Sample deals and contracts

### Charting & Visualization
- **Recharts Integration**
  - Bar charts
  - Line charts
  - Responsive containers
  - Interactive tooltips
  - Customizable colors

### Navigation
- **Sidebar Navigation**
  - Dashboard
  - Leads
  - Listings
  - Clients
  - Tasks
  - Team
  - Settings

- **Breadcrumbs**
  - Back navigation
  - Page hierarchy

### Search & Filtering
- Real-time search
- Multi-criteria filtering
- Advanced filter combinations
- Filter persistence (future)

### Pagination
- Previous/Next navigation
- Items per page control
- Total count display
- Page number indicators

---

## 📱 Responsive Design

### Layout Adaptations
- **Desktop:** Full sidebar, multi-column layouts
- **Tablet:** Collapsible sidebar, adjusted columns
- **Mobile:** Hamburger menu, stacked layouts (foundation ready)

### Component Responsiveness
- Tables become cards on mobile
- Grid layouts adapt to screen size
- Touch-friendly buttons
- Readable text sizes

---

## 🚀 Future Enhancements

### Planned Features
- Backend API integration
- Real-time data updates
- User authentication
- File upload functionality
- Email integration
- Calendar integration
- Advanced search
- Export functionality (PDF/CSV)
- Mobile app
- Push notifications
- AI-powered insights
- Automated reporting

---

## 📊 Data Structure

### Core Entities
- **Listings** - Property listings with full details
- **Clients** - Buyer/renter/seller profiles
- **Leads** - Potential clients
- **Deals** - Active negotiations
- **Contracts** - Signed agreements
- **Partners** - Co-agent network
- **Activities** - Timeline events
- **Communications** - Interaction logs
- **Tasks** - Follow-up reminders
- **Documents** - File storage
- **Viewings** - Scheduled appointments

### Analytics Entities
- **Agent Performance** - Agent metrics
- **Market Intelligence** - Area insights
- **Funnel Stages** - Pipeline metrics
- **After-Sales Metrics** - Lifecycle data
- **Dashboard Overview** - Summary statistics

---

## 🎯 Key Differentiators

1. **Dashboard-First Approach** - Everything starts from the mission control dashboard
2. **Performance Intelligence** - Data-driven agent improvement
3. **Market Intelligence** - Real-time competitive insights
4. **Complete Lifecycle** - From lead to after-sales
5. **Partner Network** - Built-in collaboration tools
6. **Comprehensive Client Management** - All client data in one place
7. **Visual Analytics** - Charts and graphs for insights
8. **Clean UI** - Premium SaaS aesthetic

---

*Last Updated: January 2024*
*Version: 1.0.0*

