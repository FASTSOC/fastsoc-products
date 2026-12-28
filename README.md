# FastSOC | USB-C products · USB-C 产品

[FS311B PD sink selector · 诱骗芯片选型](https://fastsoc.github.io/fastsoc-products/?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme) · [USB-C eMarker selector](https://fastsoc.github.io/fastsoc-products/emarker.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme) · [线缆标识芯片选型](https://fastsoc.github.io/fastsoc-products/emarker-zh.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)

## FS611 / FS612 · USB-C cable eMarkers

Choose a 5 A cable marker by power, supply and package. FS611 targets 100 W. FS612 L supports up to 140 W even when a reader shows 240 W. Use FS612 H for 240 W designs and follow the model-specific supply circuit. Never connect 48 V directly to pin 1.

按实际线缆功率、供电方式和封装选型。FS611 面向 100 W，FS612 L 最高 140 W，部分配置可能表显 240 W。240 W 方案请选 FS612 H，按型号配置供电网络，禁止 48 V 直接接入 1 脚。

### [FS611 / FS612 application notes · 10 篇英文应用指南](https://fastsoc.github.io/fastsoc-products/emarker-application-notes.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)

- [FS611 or FS612BL for a 100 W USB-C cable?](https://fastsoc.github.io/fastsoc-products/fs611-100w-usb-c-cable.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [Why a 140 W FS612AL cable can show 240 W](https://fastsoc.github.io/fastsoc-products/fs612al-140w-240w-emarker-reader.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [FS612 FUNC resistor settings for 100 W and 140 W](https://fastsoc.github.io/fastsoc-products/fs612-func-resistor-settings.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [FS612AH and FS612BH supply circuits for 240 W cables](https://fastsoc.github.io/fastsoc-products/fs612ah-240w-vbus-supply.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [One VBUS marker or two VCONN markers for USB-C?](https://fastsoc.github.io/fastsoc-products/fs611-fs612-vbus-vconn.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [Moving from FS612CL to FS612DL in a USB-C plug](https://fastsoc.github.io/fastsoc-products/fs612-sot143-dfn-pinout.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [Why a phone can show 100W MAX while drawing 28.3 W](https://fastsoc.github.io/fastsoc-products/fs612ah-phone-fast-charging-watts.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [Estimating USB-C cable loss at 4.7 A with FS612AH](https://fastsoc.github.io/fastsoc-products/fs612ah-usb-c-cable-voltage-drop.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [How to document an iPhone USB-C charging test with FS612AH](https://fastsoc.github.io/fastsoc-products/fs612ah-iphone-usb-c-charging-test.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)
- [How to qualify an FS611 or FS612 cable using a test matrix](https://fastsoc.github.io/fastsoc-products/fs611-fs612-cable-validation-matrix.html?utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme)

### FS612AH · Phone charging observations / 手机充电兼容性记录

[Search 10 observations](https://fastsoc.github.io/fastsoc-products/emarker.html?power=240&part=FS612AH&utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme#compat) · [中文查询](https://fastsoc.github.io/fastsoc-products/emarker-zh.html?power=240&part=FS612AH&utm_source=github&utm_medium=referral&utm_campaign=emarker&utm_content=readme#compat) · [English PDF](FS612AH-Compatibility-EN.pdf) · [中文 PDF](FS612AH-Compatibility-ZH.pdf) · [CSV](FS612AH-Compatibility-EN.csv)

FS612AH only. Recorded voltage and current are snapshots. Phone badges and charger ratings do not establish sustained power or 240 W EPR operation.

仅限 FS612AH。电压、电流为记录时读数，手机显示和充电器标称功率均不能证明持续功率或 240 W EPR 能力。

### KiCad · FS611 / FS612

> AI-generated KiCad library and reference designs. For reference only. Not hardware-validated.
>
> KiCad 元件库与参考设计由 AI 生成，仅供参考，未经实板验证。

[KiCad Rev A · 18 projects / 18 个工程](FastSOC-eMarker-KiCad-RevA.zip) · [14 application circuits / 规格书应用图集](FastSOC-eMarker-Applications.pdf)

Marker taps only. Keep load current off the board. Use one VBUS board or two VCONN boards per cable. Extract the complete ZIP before opening a project in KiCad 10.0.8.

评估板只连接标识芯片支路，不得承载线缆负载电流。每条线使用一块 VBUS 板或两块 VCONN 板。请完整解压后使用。

| Part 型号 | Cable 线缆 | Package 封装 | Supply 供电 | PDF |
|---|---|---|---|---|
| FS611 | 100 W | SOT23 | VBUS / VCONN | [EN](FS611-EN.pdf) · [中文](FS611-ZH.pdf) |
| FS612AL | 140 W | SOT23 | VBUS / VCONN | [EN](FS612AL-EN.pdf) · [中文](FS612AL-ZH.pdf) |
| FS612AH | 240 W | SOT23 | VBUS / VCONN | [EN](FS612AH-EN.pdf) · [中文](FS612AH-ZH.pdf) |
| FS612BL | 100 W / 140 W | SOT23-5 | VBUS / VCONN | [EN](FS612BL-EN.pdf) · [中文](FS612BL-ZH.pdf) |
| FS612BH | 240 W | SOT23-5 | VBUS / VCONN | [EN](FS612BH-EN.pdf) · [中文](FS612BH-ZH.pdf) |
| FS612CL | 100 W / 140 W | SOT143 | VBUS | [EN](FS612CL-EN.pdf) · [中文](FS612CL-ZH.pdf) |
| FS612CH | 240 W | SOT143 | VBUS | [EN](FS612CH-EN.pdf) · [中文](FS612CH-ZH.pdf) |
| FS612DL | 100 W / 140 W | DFN 1×1-4 | VBUS | [EN](FS612DL-EN.pdf) · [中文](FS612DL-ZH.pdf) |
| FS612DH | 240 W | DFN 1×1-4 | VBUS | [EN](FS612DH-EN.pdf) · [中文](FS612DH-ZH.pdf) |

[All datasheets · 双语规格书合集](FastSOC-eMarker-Datasheets.zip) · [Samples · 样品申请](mailto:gejing@fastsoc.com?subject=FastSOC%20eMarker%20samples&body=Part%20%2F%20quantity%20%2F%20destination%3A%20%0D%0A%5BeMarker%20%2F%20github%20%2F%20readme%5D)

## FS311B

> AI-generated KiCad library and reference design. For reference only. Not hardware-validated.
>
> KiCad 元件库与参考设计由 AI 生成，仅供参考，未经实板验证。

**USB Type-C PD / PPS sink controller** · FastSOC Microelectronics

[KiCad ZIP ↓](https://raw.githubusercontent.com/FASTSOC/fastsoc-products/main/FS311B-KiCad-RevA.zip) · [Schematic PDF](FS311B-9V-Schematic.pdf)

**[FS311B voltage and resistor selector](https://fastsoc.github.io/fastsoc-products/?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)** · [中文选型工具](https://fastsoc.github.io/fastsoc-products/zh.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme) · [How to request 9 V or 12 V over USB-C PD](https://fastsoc.github.io/fastsoc-products/fs311b-usb-c-pd-sink-guide.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)

[Download English PDF](https://raw.githubusercontent.com/FASTSOC/fastsoc-products/main/FS311B-V1.2-EN.pdf)　 [下载中文规格书](https://raw.githubusercontent.com/FASTSOC/fastsoc-products/main/FS311B-V1.2-ZH.pdf)　 [中文选型](#中文选型)

## IC samples · 芯片样品

| | Taobao · 速芯微样品部 | FastSOC · 原厂邮件 |
|---|---|---|
| English | [Buy FS311B on Taobao ↗](https://item.taobao.com/item.htm?id=1003475474871&skuId=6160902002312) | [Request international samples](mailto:gejing@fastsoc.com?subject=FS311B%20international%20sample%20request&body=Hello%20FastSOC%2C%0D%0APlease%20quote%20FS311B%20%28SOT23-5%29%20IC%20samples.%0D%0AQuantity%20%28pcs%29%3A%20%0D%0ADestination%20country/region%20and%20city%3A%20%0D%0ATarget%20voltage%3A%20%0D%0AApplication%20and%20load%20current%3A%20%0D%0APlease%20confirm%20availability%2C%20price%2C%20shipping%20options%2C%20freight%20and%20lead%20time.%0D%0A%5BFS311B%20%2F%20github%20%2F%20readme%5D) |
| 中文 | [淘宝购买 FS311B ↗](https://item.taobao.com/item.htm?id=1003475474871&skuId=6160902002312) | [海外样品申请](mailto:gejing@fastsoc.com?subject=FS311B%20%E6%B5%B7%E5%A4%96%E6%A0%B7%E5%93%81%E7%94%B3%E8%AF%B7&body=%E9%80%9F%E8%8A%AF%E5%BE%AE%E5%9B%A2%E9%98%9F%EF%BC%8C%E6%82%A8%E5%A5%BD%EF%BC%81%0D%0A%E6%88%91%E6%83%B3%E7%94%B3%E8%AF%B7%20FS311B%EF%BC%88SOT23-5%EF%BC%89%E8%8A%AF%E7%89%87%E6%A0%B7%E5%93%81%E3%80%82%0D%0A%E6%95%B0%E9%87%8F%EF%BC%88%E9%A2%97%EF%BC%89%EF%BC%9A%0D%0A%E6%94%B6%E8%B4%A7%E5%9B%BD%E5%AE%B6%E6%88%96%E5%9C%B0%E5%8C%BA%E5%8F%8A%E5%9F%8E%E5%B8%82%EF%BC%9A%0D%0A%E7%94%B3%E8%AF%B7%E7%94%B5%E5%8E%8B%EF%BC%9A%0D%0A%E5%BA%94%E7%94%A8%E5%8F%8A%E8%B4%9F%E8%BD%BD%E7%94%B5%E6%B5%81%EF%BC%9A%0D%0A%E8%AF%B7%E7%A1%AE%E8%AE%A4%E5%BA%93%E5%AD%98%E3%80%81%E6%8A%A5%E4%BB%B7%E3%80%81%E9%85%8D%E9%80%81%E6%96%B9%E5%BC%8F%E3%80%81%E8%BF%90%E8%B4%B9%E5%92%8C%E4%BA%A4%E6%9C%9F%E3%80%82%0D%0A%5BFS311B%20%2F%20github%20%2F%20readme%5D) |

Check that FS311B and SOT23-5 are selected before paying. Taobao may require sign-in. Direct shipping, fees and delivery times depend on the destination and must be confirmed at checkout. If direct shipping is unavailable, you can use a mainland China forwarding address. First confirm that the forwarder accepts ICs and serves your destination. Forwarding fees, duties and taxes may apply separately.

付款前请核对型号 FS311B 和封装 SOT23-5。淘宝可能要求登录。海外直送范围、运费和时效以收货地及结算页显示为准。如不支持直送，可使用中国大陆转运仓地址。下单前请向转运商确认可收寄芯片并能送达目的地。转运费、关税和税费可能另计。

**Email / 邮箱**　gejing@fastsoc.com · Include quantity, destination and target voltage. 请注明数量、目的地和目标电压。邮件询价不等于下单。

FS311B negotiates a preset voltage with a compatible USB-C power source at startup. Use it for a dedicated power input where the target stays the same until power is removed.

| Target request | Package | VIN operating range | Operating temperature | Quiescent current |
|---|---|---|---|---|
| 5–12 V in 1 V steps | SOT23-5 | 3.3–21 V | −40 to +105 °C | < 1.2 mA at 5 V |

## [FS311B application notes](https://fastsoc.github.io/fastsoc-products/fs311b-application-notes.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)

- [Can a USB-C PD charger power a 9 V guitar pedal?](https://fastsoc.github.io/fastsoc-products/fs311b-9v-pedal-power.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [Designing a 12 V USB-C fan that handles missing PD profiles](https://fastsoc.github.io/fastsoc-products/fs311b-12v-fan-startup.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [How to get 8 V from USB-C PPS with FS311B](https://fastsoc.github.io/fastsoc-products/fs311b-8v-pps-port-selection.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [FS311B FUNC resistor values for 5 V through 12 V](https://fastsoc.github.io/fastsoc-products/fs311b-func-resistor-selection.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [Fixed PDO or PPS? Identify how a USB-C source reached 12 V](https://fastsoc.github.io/fastsoc-products/fs311b-fixed-pdo-vs-pps.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [Selecting a USB-C power bank for a 10 V input](https://fastsoc.github.io/fastsoc-products/fs311b-power-bank-input.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [How to test USB-C PD compatibility on multiport chargers](https://fastsoc.github.io/fastsoc-products/fs311b-dual-port-test-plan.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [11 V USB-C PPS: separate cable drop from negotiation limits](https://fastsoc.github.io/fastsoc-products/fs311b-11v-cable-voltage-drop.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [Bring up the FS311B KiCad reference board at 9 V](https://fastsoc.github.io/fastsoc-products/fs311b-kicad-bring-up.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)
- [Qualify a 6 V USB-C input across fixed and PPS chargers](https://fastsoc.github.io/fastsoc-products/fs311b-charger-qualification.html?utm_source=github&utm_medium=referral&utm_campaign=fs311b&utm_content=readme)

## Is it right for your design?

| Requirement | Recommendation |
|---|---|
| Request 9 V at plug-in without host PD firmware | Use 300 kΩ from FUNC to GND. Confirm source support and startup current. |
| Run a 12 V load from any charger | Add voltage conversion or inhibit the load when VBUS is unsuitable. |
| Change the target while powered | Choose a controller with runtime selection. FUNC is sampled at power-up. |
| Request 15 V or 20 V | Choose another device. The VIN rating is not the request range. |

> [!IMPORTANT]
> FS311B negotiates voltage. Load current flows through the system power path. Size that path for your load and verify available source current. V1.2 does not specify a universal fallback sequence.

## 9 V application circuit

![FS311B pin connections for a 9 V request with 300 kΩ from FUNC to ground and a 1 µF VIN bypass capacitor](fs311b.svg)

Functional diagram based on Figure 2. See [pin numbering and package dimensions](FS311B-V1.2-EN.pdf) on pages 2 and 6. System protection and load switching are outside this diagram.

## Voltage selection

Disconnect power before changing FUNC. Reconnect to apply the new setting. Check source capabilities first, especially for intermediate voltages such as 8 V.

| Requested voltage · 申请电压 | FUNC → GND |
|---|---|
| 5 V | 18 kΩ |
| 6 V | 39 kΩ |
| 7 V | 75 kΩ |
| 8 V | 150 kΩ |
| 9 V | 300 kΩ |
| 10 V | 620 kΩ |
| 11 V | 910 kΩ |
| 12 V | Open / 悬空 |

## KiCad library and evaluation board · Rev A

**[Download KiCad project and libraries ↓](https://raw.githubusercontent.com/FASTSOC/fastsoc-products/main/FS311B-KiCad-RevA.zip)** · [Preview schematic](FS311B-9V-Schematic.pdf)

Open `FS311B_9V.kicad_pro` after extracting the entire archive. Includes a symbol, custom SOT23-5 footprint, 24 × 16 mm two-layer PCB, schematic, BOM, bilingual instructions and check reports. Verified in KiCad 10.0.8 with zero ERC, DRC, connectivity or schematic parity violations.

**Bench reference only.** Use an external bare USB-C receptacle breakout without CC pull-downs. J2 monitors raw VBUS. The 300 kΩ setting requests 9 V. The proposed land pattern and board have not been physically validated.

[下载 KiCad 库及参考工程](FS311B-KiCad-RevA.zip) · 需外接不带 CC 下拉的 USB-C 裸母座转接板。J2 仅用于测量。尚未打样，焊盘与实际器件需复核。

## First power-up

1. With the load isolated, check VIN bypassing, the FUNC setting and both CC connections.
2. Capture source capabilities and the request. Measure VBUS before enabling the load.
3. Check startup and steady-state voltage under load. Repeat with the plug reversed and a source that lacks the target. Confirm the system handles the actual fallback voltage.

**Limits.** VIN 36 V and CC 30 V are absolute maxima. Use Table 3 for normal operation. Figure 2 covers USB-C only.

## 中文选型

FS311B 适合上电时确定取电目标的 USB-C 受电设备。通过上表选择 FUNC 对地电阻，断电后更改。申请 9 V 时接 300 kΩ，申请 12 V 时悬空。VIN 对地建议接 1 µF 电容。

芯片负责协商，负载电流走系统供电路径。若目标电压缺档，V1.2 未给出完整回退顺序。先测 VBUS，再使能负载。需要恒定输出时请另配稳压电路。VIN 36 V 和 CC 30 V 均为极限值，正常工作条件见表 3。

## Documents and support

**V1.2 · November 2025**　[English PDF](FS311B-V1.2-EN.pdf) · [中文 PDF](FS311B-V1.2-ZH.pdf) · [FastSOC](https://github.com/FASTSOC)

**Ordering code** FS311B · SOT23-5 · 3,000 units per reel

For samples or a design review, email **[gejing@fastsoc.com](mailto:gejing@fastsoc.com)** with your target voltage, continuous and startup current, source model, acceptable fallback and prototype date.
