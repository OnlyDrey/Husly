# Energy

The Energy page appears when Husly finds an electricity price, a power sensor or a device that measures power.

## Price

`electricity_price` is a sensor whose state is the price now and which has today's prices in the attribute `raw_today`, and tomorrow's in `raw_tomorrow`. Each item has `start` and `value`. This is the format of the [Nord Pool integration in HACS](https://github.com/custom-components/nordpool). Prices per quarter are averaged per hour.

The price must be in the main unit per kWh, such as 1.08 kr or $0.21, and include VAT. Currency comes from the settings in Home Assistant.

Other price integrations work through a template sensor that gives the same attributes.

## Power

`power` is the usage of the whole house in watts. Husly does not guess this one, since many sensors measure power.

## Usage per device

Switches that have a power sensor on the same device are found automatically. Set `devices` to choose them yourself:

```yaml
devices:
  - name: Washing machine
    icon: mdi:washing-machine
    switch: switch.washing_machine
    power: sensor.washing_machine_power
    confirm: true
  - name: Bathroom floor
    icon: mdi:heating-coil
    switch: climate.bathroom
    watt: 800
```

`watt` is a fixed number for devices without a power sensor, used while they are on. `confirm` asks before turning off.

## Meter

`meter` is the start of the sensor names from a meter reader such as [AMS reader](https://amsleser.no). With `meter: sensor.ams_1234`, Husly reads the ones that exist of:

| Sensor | Content |
| --- | --- |
| `sensor.ams_1234_dayuse` | Usage today, kWh |
| `sensor.ams_1234_monthuse` | Usage this month, kWh |
| `sensor.ams_1234_daycost` | Cost today |
| `sensor.ams_1234_monthcost` | Cost this month |
| `sensor.ams_1234_peaks0` to `peaks2` | The three highest daily peaks this month, kWh/h |
| `sensor.ams_1234_threshold` | The current capacity tier, kW |

## Grid tariff

Add it under **Energy > Contract**, or in YAML. Several entries can be listed, and the newest one that has started is used.

```yaml
grid_tariffs:
  - from: "2026-01-01"
    name: My grid company
    energy: 0.15          # per kWh
    tiers:                # capacity: up to this many kW, price per month
      - [5, 150]
      - [10, 250]
      - [15, 350]
```

In Norway, enter the energy charge without the electricity tax, since Husly adds that.

Leave out `tiers`, or set it to `[]`, if your grid company has no capacity tiers.

## Norway

When the country in Home Assistant is Norway, you can choose between electricity support, Norgespris and neither under **Energy > Contract**. Price, bill and comparison then follow the public rates, which are in [`src/tables.js`](../src/tables.js) and have to be updated when they change. The figures are estimates, not an invoice.

## Price automation

`price_override` is an automation, or anything else that can be turned on and off, that controls devices by price. It gets a switch on the Energy page.
