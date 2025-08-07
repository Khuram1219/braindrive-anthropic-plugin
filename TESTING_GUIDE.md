# 🚀 Claude Plugin Testing Guide

This guide shows you how to test and build your Claude plugin the same way as the default BrainDrive plugins.

## ✅ **Build Status: SUCCESSFUL**

Your Claude plugin has been successfully built! The build created:

- ✅ `dist/remoteEntry.js` (142KB) - Module Federation entry point
- ✅ `dist/index.html` (3.2KB) - Plugin HTML template
- ✅ All TypeScript definitions and source maps
- ✅ Component and utility files

## 🧪 **Testing Methods**

### **Method 1: Development Testing (Recommended)**

#### **Step 1: Start BrainDrive Backend**

```bash
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload --host localhost --port 8005
```

#### **Step 2: Start BrainDrive Frontend**

```bash
# Terminal 2 - Frontend
cd frontend
npm run dev
```

#### **Step 3: Access BrainDrive**

- Open: http://localhost:5173
- Login to your BrainDrive account

#### **Step 4: Install Plugin via Plugin Manager**

1. Navigate to **Plugin Manager** in BrainDrive
2. Click **"Install Plugin"**
3. Choose **"Local File Upload"** method
4. Create a ZIP file of your plugin:
   ```bash
   # From the BrainDrive root directory
   cd plugins/BrainDriveClaude
   # Create ZIP (Windows)
   powershell Compress-Archive -Path * -DestinationPath ../BrainDriveClaude.zip
   # Or use any ZIP tool to create: BrainDriveClaude.zip
   ```
5. Upload the ZIP file through the Plugin Manager
6. Click **"Install"**

#### **Step 5: Test the Plugin**

1. Go to **Settings** page in BrainDrive
2. Look for **"Claude API Keys"** section
3. Test the functionality:
   - Enter a Claude API key (starts with sk-ant-)
   - Test validation
   - Test save/remove functionality
   - Test theme switching

### **Method 2: Direct Backend Integration**

#### **Step 1: Copy Plugin to Backend**

```bash
# Copy the built plugin to backend plugins directory
cp -r plugins/BrainDriveClaude backend/app/plugins/
```

#### **Step 2: Restart Backend**

```bash
# Restart the backend server
# The plugin should be automatically detected
```

#### **Step 3: Test via API**

```bash
# Test plugin installation
curl -X POST "http://localhost:8005/api/v1/plugins/install" \
  -H "Content-Type: application/json" \
  -d '{
    "plugin_slug": "BrainDriveClaude",
    "version": "1.0.0",
    "source_url": "local"
  }'
```

### **Method 3: Development Mode with Hot Reload**

#### **Step 1: Start Development Server**

```bash
cd plugins/BrainDriveClaude
npm run dev
```

#### **Step 2: Access Development Server**

- Open: http://localhost:9007
- You should see the plugin's HTML page

#### **Step 3: Test Component**

1. Open browser developer tools
2. Check console for any errors
3. Test component functionality
4. Verify CSS styling

## 🔧 **Build Commands**

### **Development Build**

```bash
cd plugins/BrainDriveClaude
npm run dev
```

### **Production Build**

```bash
cd plugins/BrainDriveClaude
npm run build
```

### **Clean Build**

```bash
cd plugins/BrainDriveClaude
npm run clean
npm run build
```

## 🐛 **Debugging Tips**

### **Common Issues**

1. **Build Errors**

   - Check TypeScript compilation
   - Verify all imports are correct
   - Ensure all dependencies are installed

2. **Plugin Not Loading**

   - Check webpack configuration
   - Verify module federation setup
   - Check browser console for errors

3. **API Key Validation**

   - Ensure API key starts with `sk-ant-`
   - Check minimum length (26 characters)
   - Verify no special characters

4. **Theme Issues**
   - Check CSS variables
   - Verify theme service integration
   - Test both light and dark themes

### **Debug Mode**

Enable debug logging:

```javascript
// In browser console
localStorage.setItem("claude-debug", "true");
```

## 📊 **Testing Checklist**

### **Core Functionality**

- [ ] Plugin installs successfully
- [ ] Component renders correctly
- [ ] API key validation works
- [ ] Save/remove functionality works
- [ ] Error handling displays properly
- [ ] Theme switching works

### **UI/UX Testing**

- [ ] Responsive design on mobile
- [ ] Dark/light theme support
- [ ] Loading states display correctly
- [ ] Error messages are clear
- [ ] Success messages appear
- [ ] Confirmation dialogs work

### **Integration Testing**

- [ ] Settings integration works
- [ ] API service calls succeed
- [ ] Database operations work
- [ ] User scoping functions correctly
- [ ] Plugin lifecycle management works

## 🚀 **Deployment**

### **Local Deployment**

1. Build the plugin: `npm run build`
2. Create ZIP file
3. Install via Plugin Manager
4. Test functionality

### **Production Deployment**

1. Build with production settings
2. Test thoroughly
3. Deploy to production environment
4. Monitor for issues

## 📝 **Notes**

- The plugin uses Module Federation for integration
- API keys are encrypted before storage
- All API calls use HTTPS
- Error handling is comprehensive
- Theme support is built-in
- Mobile responsive design included
