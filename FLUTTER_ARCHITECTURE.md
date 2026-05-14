# SensMaster FF - Flutter Architecture

## 1. Project Directory Structure
```text
sensmaster_ff/
├── android/                   # Android native code (useful for Overlay permissions)
├── ios/                       # iOS native code
├── lib/
│   ├── main.dart              # Entry point
│   ├── core/                  # Core configurations, themes, constants
│   │   ├── theme.dart
│   │   ├── constants.dart
│   │   └── size_config.dart
│   ├── models/                # Data models
│   │   ├── device_model.dart
│   │   └── sens_config.dart
│   ├── services/              # API and system level services
│   │   ├── database_service.dart     # Local DB of 400 devices
│   │   ├── crawler_service.dart      # Web scraper fallback 
│   │   ├── overlay_service.dart      # Handles Virtual Crosshair
│   │   └── optimizer_service.dart    # System scripts execution
│   ├── providers/             # State Management (Provider/Riverpod)
│   │   ├── sens_provider.dart
│   │   ├── overlay_provider.dart
│   │   └── app_state.dart
│   ├── screens/               # Main UI Screens
│   │   ├── home/              # Main Dashboard/TabBar
│   │   ├── sensitivity/       # Section 1
│   │   ├── hud/               # Section 2
│   │   ├── dpi/               # Section 3
│   │   ├── overlay/           # Section 4
│   │   └── optimizer/         # Section 5
│   └── widgets/               # Reusable UI components
│       ├── custom_dropdown.dart
│       ├── device_card.dart
│       ├── terminal_window.dart
│       └── glassmorphic_container.dart
└── pubspec.yaml               # Dependencies
```

## 2. Necessary Flutter Packages
To achieve the deep system integrations and UI requirements, add these to your `pubspec.yaml`:

```yaml
dependencies:
  flutter:
    sdk: flutter
  # State Management
  provider: ^6.1.1
  
  # UI & Styling
  google_fonts: ^6.1.0
  flutter_animate: ^4.2.0    # For smooth gaming UI animations
  
  # System & Overlay (Crucial for Section 4)
  flutter_overlay_window: ^0.4.2  # Allows drawing over other apps (Virtual Crosshair)
  system_settings: ^2.1.0         # To push users to accessibility/overlay permissions
  
  # Data & Device Info
  device_info_plus: ^9.1.1   # Auto-detect user's device
  sqflite: ^2.3.0            # Local database for the 400+ device configs
  
  # Fallback Web Scraper (Section 1)
  http: ^1.1.0
  html: ^0.15.4              # For parsing DOM from crawler search results
```

## 3. Core Logic & Main UI (Section 1) Example

### `main.dart`
```dart
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'screens/home/home_screen.dart';
import 'providers/sens_provider.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => SensProvider()),
      ],
      child: const SensMasterApp(),
    ),
  );
}

class SensMasterApp extends StatelessWidget {
  const SensMasterApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'SensMaster FF',
      theme: ThemeData.dark().copyWith(
        scaffoldBackgroundColor: const Color(0xFF0F172A), // Deep dark for gamers
        primaryColor: const Color(0xFF10B981), // Neon Green
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF10B981),
          secondary: Color(0xFFF59E0B),
        ),
      ),
      home: const HomeScreen(),
    );
  }
}
```

### `screens/home/home_screen.dart`
```dart
import 'package:flutter/material.dart';
import '../sensitivity/sensitivity_screen.dart';
// Import other screens...

class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);

  @override
  _HomeScreenState createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _currentIndex = 0;
  
  final List<Widget> _pages = [
    const SensitivityScreen(),
    const Center(child: Text('HUD Settings')), // Placeholder
    const Center(child: Text('DPI Analysis')), // Placeholder
    const Center(child: Text('Overlay')),      // Placeholder
    const Center(child: Text('Optimizer')),    // Placeholder
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('SensMaster FF', style: TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: Colors.transparent,
        elevation: 0,
        centerTitle: true,
      ),
      body: _pages[_currentIndex],
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        selectedItemColor: Theme.of(context).primaryColor,
        unselectedItemColor: Colors.grey,
        backgroundColor: const Color(0xFF1E293B),
        type: BottomNavigationBarType.fixed,
        onTap: (index) => setState(() => _currentIndex = index),
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.tune), label: 'Sens'),
          BottomNavigationBarItem(icon: Icon(Icons.dashboard_customize), label: 'HUD'),
          BottomNavigationBarItem(icon: Icon(Icons.mouse), label: 'DPI'),
          BottomNavigationBarItem(icon: Icon(Icons.api), label: 'Overlay'),
          BottomNavigationBarItem(icon: Icon(Icons.speed), label: 'Boost'),
        ],
      ),
    );
  }
}
```

### `providers/sens_provider.dart` (Core Logic)
```dart
import 'package:flutter/material.dart';

class SensProvider with ChangeNotifier {
  String _selectedOS = 'Android';
  String _selectedDevice = 'iPhone 14 Pro Max';
  String _selectedPlaystyle = 'Battle Royale';
  String _selectedWeapon = 'SMG';
  
  bool _isLoading = false;
  Map<String, dynamic>? _results;

  // Getters
  String get selectedOS => _selectedOS;
  bool get isLoading => _isLoading;
  Map<String, dynamic>? get results => _results;

  // Setters
  void updateSelection({String? os, String? device, String? playstyle, String? weapon}) {
    if (os != null) _selectedOS = os;
    if (device != null) _selectedDevice = device;
    if (playstyle != null) _selectedPlaystyle = playstyle;
    if (weapon != null) _selectedWeapon = weapon;
    notifyListeners();
  }

  Future<void> calculatePerfectSens() async {
    _isLoading = true;
    _results = null;
    notifyListeners();

    // 1. Simulate Database Query (Check local 400 DB)
    await Future.delayed(const Duration(milliseconds: 1500)); 
    
    // Core Algorithm Mock Logic
    bool deviceFoundInDB = _checkLocalDB(_selectedDevice);
    
    if (deviceFoundInDB) {
      _results = _generateSensFormula(_selectedDevice, _selectedPlaystyle, _selectedWeapon);
    } else {
      // 2. Fallback Logic: Web Crawler
      _results = await _crawlWebForSens(_selectedDevice);
    }

    _isLoading = false;
    notifyListeners();
  }

  bool _checkLocalDB(String device) {
    // Logic to check SQLite database
    List<String> knownDevices = ['iPhone 14 Pro Max', 'Samsung S23 Ultra', 'iPad Pro M2'];
    return knownDevices.contains(device);
  }

  Map<String, dynamic> _generateSensFormula(String device, String playstyle, String weapon) {
    // Deep game-knowledge adjustments
    int baseSens = (playstyle == 'Clash Squad') ? 95 : 85;
    if (weapon == 'Shotgun') baseSens += 5; // Needs faster flicks
    
    return {
      'general': baseSens.clamp(0, 100),
      'redDot': (baseSens - 2).clamp(0, 100),
      'scope2x': (baseSens - 5).clamp(0, 100),
      'scope4x': (baseSens - 10).clamp(0, 100),
      'sniperScope': 50,
      'freeLook': 65,
      'fireButtonSize': (weapon == 'Shotgun') ? 55 : 45,
      'source': 'SensMaster Validated DB',
    };
  }

  Future<Map<String, dynamic>> _crawlWebForSens(String device) async {
    // 3. Fallback logic where we scrape "best free fire sens for $device"
    await Future.delayed(const Duration(seconds: 2)); // Simulate HTTP request
    
    return {
      'general': 100,
      'redDot': 95,
      'scope2x': 90,
      'scope4x': 85,
      'sniperScope': 40,
      'freeLook': 50,
      'fireButtonSize': 50,
      'source': 'Crawled Data from Community Forums',
    };
  }
}
```
