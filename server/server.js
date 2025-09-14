import express from 'express';
import cors from 'cors';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import multer from 'multer';
import fs from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = join(__dirname, 'uploads');
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Get file extension
    const ext = file.originalname.split('.').pop();
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `${uniqueSuffix}.${ext}`);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Not an image! Please upload an image.'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Initialize database with default data
const defaultData = { 
  users: [],
  items: []
};
const adapter = new JSONFile(join(__dirname, 'db.json'));
const db = new Low(adapter, defaultData);

// Read existing data or initialize with default data
await db.read();
if (!db.data) {
  db.data = defaultData;
  await db.write();
}

app.use(cors());
app.use(express.json());
// Serve uploaded files statically
app.use('/uploads', express.static(join(__dirname, 'uploads')));

// Register endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // Check if user already exists
    const existingUser = db.data.users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const user = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      password: hashedPassword
    };

    // Save user to database
    db.data.users.push(user);
    await db.write();

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    res.status(201).json({
      message: 'User registered successfully',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = db.data.users.find(user => user.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    res.json({
      message: 'Login successful',
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Items endpoints
app.get('/api/items', async (req, res) => {
  try {
    res.json(db.data.items);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Server error while fetching items' });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;
    
    const newItem = {
      id: Date.now().toString(),
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      createdAt: new Date().toISOString()
    };

    db.data.items.push(newItem);
    await db.write();

    res.status(201).json({
      message: 'Item added successfully',
      item: newItem
    });
  } catch (error) {
    console.error('Error adding item:', error);
    res.status(500).json({ message: 'Server error while adding item' });
  }
});

app.get('/api/items/:id', async (req, res) => {
  try {
    const item = db.data.items.find(item => item.id === req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    console.error('Error fetching item:', error);
    res.status(500).json({ message: 'Server error while fetching item' });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;
    console.log('Received update request with data:', req.body);
    
    const itemIndex = db.data.items.findIndex(item => item.id === req.params.id);

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const updatedItem = {
      ...db.data.items[itemIndex],
      name,
      description,
      price: parseFloat(price),
      imageUrl,
      updatedAt: new Date().toISOString()
    };

    console.log('Updating item to:', updatedItem);
    db.data.items[itemIndex] = updatedItem;
    await db.write();
    console.log('Database updated successfully');

    res.json({
      message: 'Item updated successfully',
      item: updatedItem
    });
  } catch (error) {
    console.error('Error updating item:', error);
    res.status(500).json({ message: 'Server error while updating item' });
  }
});

app.delete('/api/items/:id', async (req, res) => {
  try {
    const itemIndex = db.data.items.findIndex(item => item.id === req.params.id);

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found' });
    }

    db.data.items.splice(itemIndex, 1);
    await db.write();

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Error deleting item:', error);
    res.status(500).json({ message: 'Server error while deleting item' });
  }
});

// File upload endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  
  const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 