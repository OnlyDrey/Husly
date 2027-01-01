# Energy

The Energy page appears when Husly finds an electricity price, a power sensor or a device that measures power.

## Price

`electricity_price` is a sensor whose state is the price now and which has today's prices in the attribute `raw_today`, and tomorrow's in `raw_tomorrow`. Each item has `start` and `value`. This is the format of the [Nord Pool integration in HACS](https://github.com/custom-components/nordpool). Prices per quarter are averaged per hour.

The price must be in the main unit per kWh, such as 1.08 kr or $0.21, and include VAT. Currency comes from the settings in Home Assistant.

Other price integrations work through a template sensor that gives the same attributes.

## Power

`power` is the usage of the whole house. Husly finds it from a meter reader, see [Meter](#meter), or from the grid in the Energy settings of Home Assistant. To choose another sensor, edit **Energy > Usage** and press **Change** next to **Whole house**, or set `power`. Both W and kW work.

## Usage per device

Everything that can be controlled and has a power sensor on the same device is found automatically: plugs, heaters, heating cables, lights and so on. Press **Add device** at the bottom of **Usage** to add what is missing, such as a sensor without a switch, or a switch without a sensor. Hide or remove devices in Edit.

With a sensor for the whole house, the page also shows how much of the usage comes from the devices in the list and how much from everything else.

Set `devices` to replace what is found:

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

`meter` is the start of the sensor names from a meter reader such as [AMS reader](https://amsleser.no). It is found automatically when it has both `_dayuse` and `_monthuse`. With `meter: sensor.ams_1234`, Husly reads the ones that exist of:

| Sensor | Content |
| --- | --- |
| `sensor.ams_1234_dayuse` | Usage today, kWh |
| `sensor.ams_1234_monthuse` | Usage this month, kWh |
| `sensor.ams_1234_daycost` | Cost today |
| `sensor.ams_1234_monthcost` | Cost this month |
| `sensor.ams_1234_peaks0` to `peaks2` | The three highest daily peaks this month, kWh/h |
| `sensor.ams_1234_threshold` | The current capacity tier, kW |

### Earlier months

Use the arrows on the **Meter** page to browse the months. Press the name of the month to choose year and month. Press or drag across the charts to see the usage and cost of a day or a month. Husly uses the hourly statistics in Home Assistant for the usage of the whole house (`power`, or the grid in the Energy settings) and for the electricity price, so it goes back as far as they do. No meter reader is needed for this.

When the spot price is missing for some hours, they are calculated with the average price of the month, and the page tells you how many there are. With Norgespris this does not change the cost, since the price per kWh is the same whatever the spot price is, so a month without any prices can be calculated too. Hours without usage are not part of the cost. Power peaks are the highest hour of each of three days, calculated from the average power per hour.

## Contract

Contracts are added under **Energy > Contract** with the date they start, a markup, a fixed fee and, if you want, the supplier. Each one applies until the next, so keep the old one and add a new one when you change. A contract without a date applies from the beginning. When a contract starts during a month, the fixed fee is divided by the number of days.

## Grid tariff

Add it under **Energy > Contract**, or in YAML. Several entries can be listed. Each one applies from its date until the next, also for earlier months. Before the first one there is no grid tariff in the calculation.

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

In Norway, enter the price from your grid company including VAT but without the electricity tax and the Enova fee. Husly adds them and shows them in the form. The rates come from [Skatteetaten](https://www.skatteetaten.no/satser/elektrisk-kraft/) and are part of Husly, not fetched while it runs. You can change them under **Public rates**.

Leave out `tiers`, or set it to `[]`, if your grid company has no capacity tiers.

## Norway

When the country in Home Assistant is Norway, you can choose between electricity support, Norgespris and neither under **Energy > Contract**. Price, bill and comparison then follow the public rates, which are listed under **Public rates** on the same page. Husly has the known ones, and you can enter new ones with a start date when they change. The page tells you when the rates are from an earlier year. They go back to December 2021, when electricity support started, and Norgespris to October 2025. A contract with Norgespris counts as electricity support before that. Until September 2023, support is calculated from the average price of the month, as it was then. The figures are estimates, not an invoice.

## Price automation

`price_override` is an automation, or anything else that can be turned on and off, that controls devices by price. It gets a switch on the Energy page.
