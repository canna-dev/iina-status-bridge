// IINA Status Bridge Plugin v2.0.0
// VLC-compatible JSON output for Discord Rich Presence

var console = iina.console;
var core = iina.core;
var event = iina.event;
var file = iina.file;
var utils = iina.utils;
var preferences = iina.preferences;

var isActive = false;
var updateTimer = null;
var hasShownDataLocation = false; // Flag to only show @data location once
var hasShownTmpLocation = false;  // Flag to only show @tmp location once

    function writeStatus() {
        console.log("writeStatus called - checking properties...");
        
        var position = core.status.position;
        var duration = core.status.duration; 
        var paused = core.status.paused;  // FIXED: Use documented API property
        var idle = core.status.idle;      // Check if no file is loaded
        var volume = core.audio.volume;
        // Use title first (better for display), fallback to URL filename
        var filename = core.status.title || (core.status.url ? core.status.url.split('/').pop() : '');
        
        console.log("Position:", position);
        console.log("Duration:", duration);
        console.log("Paused (documented API):", paused);
        console.log("Idle (no file loaded):", idle);
        console.log("Volume:", volume);
        console.log("Filename:", filename);
        
        // Determine the correct state
        var state;
        if (idle) {
            state = "idle";  // No file loaded
        } else if (paused) {
            state = "paused";
        } else {
            state = "playing";
        }
        
        var status = {
            "filename": filename,
            "time": Math.floor(position || 0),
            "length": Math.floor(duration || 0),
            "volume": volume || 0,
            "state": state
        };
        
        console.log("Status object created:", status);
        
        // Get user preferences
        var outputPath = preferences.get("outputPath") || "@data/status.json";
        var showFinderOnStart = preferences.get("showFinderOnStart");
        if (showFinderOnStart === undefined) showFinderOnStart = true;
        
        // Use configured output path (default: @data for persistent access by external applications)
        try {
            file.write(outputPath, JSON.stringify(status));
            console.log("SUCCESS: File written to " + outputPath);
            
            // Show where the file is actually located for external access (only once, if enabled)
            if (showFinderOnStart && !hasShownDataLocation && outputPath.indexOf('@data') === 0) {
                try {
                    file.showInFinder('@data/');
                    console.log("@data directory location shown in Finder (first time only)");
                    hasShownDataLocation = true;
                } catch (finderErr) {
                    console.log("Could not show @data in Finder:", finderErr.message);
                }
            }
            
        } catch (e) {
            console.log("@data write failed:", e.message);
            
            // Fallback to @tmp directory
            try {
                file.write('@tmp/status.json', JSON.stringify(status));
                console.log("SUCCESS: File written to @tmp/status.json (temporary)");
                
                // Show temp location (only once)
                if (!hasShownTmpLocation) {
                    try {
                        file.showInFinder('@tmp/');
                        console.log("@tmp directory location shown in Finder (first time only)");
                        hasShownTmpLocation = true;
                    } catch (finderErr2) {
                        console.log("Could not show @tmp in Finder:", finderErr2.message);
                    }
                }
                
            } catch (e2) {
                console.log("@tmp fallback failed:", e2.message);
                core.osd("Status Bridge: Failed to write status file - " + e2.message, 3);
            }
        }
    }

function start() {
  console.log('Starting IINA Status Bridge...');
  
  if (isActive) {
    console.log('Already active, returning');
    return;
  }
  
  isActive = true;
  console.log('Setting active to true');
  
  // Show current settings
  var pollingInterval = preferences.get("pollingInterval") || 1000;
  var showFinderOnStart = preferences.get("showFinderOnStart");
  if (showFinderOnStart === undefined) showFinderOnStart = true;
  var outputPath = preferences.get("outputPath") || "@data/status.json";
  
  console.log('=== IINA Status Bridge Settings ===');
  console.log('Polling interval: ' + pollingInterval + 'ms');
  console.log('Show Finder on start: ' + showFinderOnStart);
  console.log('Output path: ' + outputPath);
  console.log('====================================');
  
  // Test basic functionality using OFFICIAL IINA APIs
  try {
    console.log('Testing file write with OFFICIAL @tmp pseudo folder...');
    file.write('@tmp/iina-test.json', '{"test": true}');
    console.log('Test file write successful to @tmp/');
  } catch (e) {
    console.log('Test file write failed: ' + e.message);
  }
  
  // Test path resolution
  try {
    console.log('Testing OFFICIAL path resolution...');
    var resolvedHome = utils.resolvePath('~/');
    console.log('Resolved home directory: ' + resolvedHome);
  } catch (e) {
    console.log('Path resolution test failed: ' + e.message);
  }
  
  // Test OSD
  try {
    core.osd('Status Bridge: Starting...');
    console.log('OSD test successful');
  } catch (e) {
    console.log('OSD test failed: ' + e.message);
  }
  
  // Initial status write
  console.log('Writing initial status...');
  writeStatus();
  
  // Set up timer with error handling
  console.log('Setting up timer...');
  updateTimer = setInterval(function() {
    try {
      console.log('Timer tick - writing status');
      writeStatus();
    } catch (e) {
      console.log('Timer error: ' + e.message);
    }
  }, pollingInterval); // Use configurable interval
  
  console.log('Start function completed');
}

function stop() {
  console.log('Stopping IINA Status Bridge...');
  
  if (!isActive) {
    console.log('Not active, returning');
    return;
  }
  
  isActive = false;
  
  if (updateTimer) {
    clearInterval(updateTimer);
    updateTimer = null;
    console.log('Timer cleared');
  }
  
  console.log('Stop function completed');
}

// Simple event handlers with extensive logging
console.log('Setting up event handlers...');

try {
  event.on('iina.file-loaded', function() {
    console.log('EVENT: File loaded');
    writeStatus();
  });
  console.log('iina.file-loaded handler registered');
} catch (e) {
  console.log('Failed to register iina.file-loaded: ' + e.message);
}

try {
  event.on('mpv.pause.changed', function() {
    console.log('EVENT: Pause changed');
    writeStatus();
  });
  console.log('mpv.pause.changed handler registered');
} catch (e) {
  console.log('Failed to register mpv.pause.changed: ' + e.message);
}

// Auto-start with delay and logging
console.log('Setting up auto-start...');
setTimeout(function() {
  console.log('Auto-starting Status Bridge...');
  start();
}, 1000);

// Global API for manual control and testing
global.statusBridge = {
  start: start,
  stop: stop,
  update: writeStatus,
  test: function() {
    console.log('Manual test called');
    writeStatus();
  }
};

console.log('Plugin initialization completed');
console.log('You can manually test with: statusBridge.test()');

console.log('IINA Status Bridge v2.0.0 loading...');
start();
