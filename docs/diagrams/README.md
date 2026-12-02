# Visual Diagrams for Signage Operations Platform

This directory contains Mermaid diagram files (.mmd) that can be converted to visual images for presentations, documentation, and development reference.

## 📊 Available Diagrams

### 🗄️ **Database & Architecture**
- **`er-diagram.mmd`** - Complete Entity Relationship Diagram with all tables and relationships
- **`system-architecture.mmd`** - High-level system architecture showing layers and components

### 🔄 **Business Process Flows**
- **`customer-onboarding-flow.mmd`** - Customer registration and setup process
- **`manufacturing-workflow.mmd`** - Production manufacturing flow with quality checks
- **`installation-process-flow.mmd`** - Installation scheduling and execution
- **`maintenance-request-flow.mmd`** - Maintenance request lifecycle
- **`inventory-management-flow.mmd`** - Inventory tracking and management
- **`financial-flow.mmd`** - Invoicing and payment processing

### 📡 **Technical Flows**
- **`realtime-data-sync.mmd`** - Real-time data synchronization architecture

### 👥 **User Experience**
- **`user-journey-project-manager.mmd`** - Project manager workflow journey
- **`user-journey-manufacturing-supervisor.mmd`** - Manufacturing supervisor daily workflow

### 🛡️ **Admin Interfaces**
- **`admin-dashboard-layout.mmd`** - Administrative dashboard structure

## 🎨 **How to Use These Diagrams**

### **Option 1: Online Mermaid Editor**
1. Go to [mermaid.live](https://mermaid.live) or [mermaidchart.com](https://mermaidchart.com)
2. Copy the content of any `.mmd` file
3. Paste into the editor
4. Export as PNG, SVG, or PDF

### **Option 2: VS Code Extension**
1. Install the "Mermaid Preview" extension in VS Code
2. Open any `.mmd` file
3. Use Ctrl+Shift+V to preview
4. Right-click to export as image

### **Option 3: Command Line**
```bash
# Install mermaid-cli
npm install -g @mermaid-js/mermaid-cli

# Convert to PNG
mmdc -i er-diagram.mmd -o er-diagram.png

# Convert to SVG
mmdc -i er-diagram.mmd -o er-diagram.svg
```

### **Option 4: Integration with Documentation**
- **GitHub/GitLab**: Mermaid diagrams render automatically in Markdown
- **Notion**: Paste Mermaid code blocks
- **Confluence**: Use Mermaid macro
- **PowerPoint**: Copy as image from online editor

## 📋 **Diagram Categories**

### **Strategic Level Diagrams**
- ER Diagram - Shows complete data model
- System Architecture - High-level technical view
- User Journeys - Experience mapping

### **Operational Level Diagrams**
- Process Flows - Day-to-day operations
- Sequence Diagrams - System interactions
- State Diagrams - Status transitions

### **Implementation Level Diagrams**
- Dashboard Layouts - UI structure
- Data Sync - Technical implementation
- Admin Interfaces - Management tools

## 🎯 **Recommended Usage**

### **For Stakeholders**
- Use ER Diagram for database discussions
- Use Process Flows for operational reviews
- Use User Journeys for UX presentations

### **For Developers**
- Use System Architecture for technical planning
- Use Sequence Diagrams for API design
- Use Data Sync for real-time features

### **For Training**
- Use Process Flows for employee onboarding
- Use User Journeys for role-based training
- Use Admin Layouts for system administration

## 🔄 **Keeping Diagrams Updated**

When making changes to the system:
1. Update corresponding `.mmd` files
2. Regenerate images if needed
3. Update documentation references
4. Share with team for review

## 📞 **Support**

For help with:
- **Mermaid syntax**: [mermaid.js.org](https://mermaid.js.org)
- **Diagram tools**: Check each tool's documentation
- **Integration issues**: Refer to platform-specific guides

These diagrams provide a complete visual representation of your signage operations platform from database design to user workflows! 🚀
