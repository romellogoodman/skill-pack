---
title: Kestrel 2 Weather Station
subtitle: Field installation manual
author: Northfold Instruments
version: v2.3
lang: en
---

# Before you begin

The Kestrel 2 is a self-contained weather station for farms, schools and small airfields. It measures wind, rain, temperature, humidity and pressure, and stores a reading every minute on an SD card. This manual covers siting, mounting and first start-up. It assumes two people and about three hours.

## What is in the box

Check the contents against this list before you travel to the site. A missing U-bolt is easy to replace in a workshop and impossible to replace on a hillside.

- Sensor head with 3 m cable
- Logger unit with LED status light
- Two-section aluminium mast, 2 m assembled
- Mounting kit: two U-bolts, four M8 nuts, ground spike
- USB cable for configuration

## Choosing a site

Wind readings are only meaningful if the sensor head is clear of obstructions. As a rule, the distance to any building or tree should be at least ten times its height. Where that is impossible, mount the mast on the windward side and record the compromise in the site log.

Margin: The ten-times rule comes from the World Meteorological Organization's siting guidance for surface stations.

Avoid rooftops. A roof heats the air above it and makes its own turbulence, and both will show up in the data as weather that did not happen.

# Installation

## Mounting the mast

Margin: Tighten the U-bolts to 12 N·m. Past that the aluminium tube starts to deform.

Drive the ground spike until its collar is flush with the soil, then slide the lower mast section over it and fit both U-bolts finger-tight. Check the mast with a spirit level on two sides before tightening the nuts.

Fit the upper section and the sensor head on the ground, before raising them. The arrow on the head must point to true north, not magnetic north; take the bearing from the GPS in a phone rather than from a compass.

### Step by step

1. Drive the ground spike.
2. Assemble the mast.
    1. Slide the lower section over the spike.
    2. Fit the U-bolts finger-tight and level the mast.
    3. Tighten the nuts.
3. Attach the sensor head and align it to true north.
4. Route the cable down the mast and connect the logger.

![Mast assembly, side view](img/mast-diagram.png)

Figure 1. Mast assembly, side view: ground spike, lower section with U-bolts, upper section, sensor head.

## Sensor specifications

| Sensor | Range | Accuracy | Interval |
|---|---|---|---|
| Wind speed | 0 to 60 m/s | ±0.5 m/s | 3 s |
| Temperature | -40 to 60 °C | ±0.3 °C | 60 s |
| Humidity | 0 to 100 % | ±2 % | 60 s |
| Rainfall | 0.2 mm per tip | ±4 % | per tip |

# First start-up

## Configuring the logger

Connect the logger to a laptop with the USB cable. It appears as a drive containing one file, `station.ini`. Edit it in any text editor:

```ini
[station]
name = north-field
elevation_m = 212
interval_s = 60
timezone = UTC
```

Save the file and eject the drive. The logger restarts by itself.

Margin: Leave the timezone on UTC even if the site observes daylight saving. Converting later is easy; untangling a doubled hour is not.

## Reading the status light

The LED on the logger blinks green once a minute when a reading is stored. A steady red light means the SD card is full or missing. No light at all after start-up means the battery connector is not seated.
