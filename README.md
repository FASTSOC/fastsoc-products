# FastSOC | FS311B

**USB Type-C PD / PPS Sink Controller · USB-C PD / PPS 受电端协议芯片**

[English datasheet · V1.2 (PDF)](FS311B-V1.2-EN.pdf) · [中文规格书 · V1.2 (PDF)](FS311B-V1.2-ZH.pdf)

## USB-C PD sink controller

Set a target voltage with the FUNC pin. At power-up, FS311B negotiates with the USB-C power source over CC1 and CC2. A 300 kΩ resistor from FUNC to GND selects a 9 V request.

**SOT23-5** · VIN 3.3–21 V · Normal operating range

| Requested voltage | FUNC → GND |
|---|---|
| 5 V | 18 kΩ |
| 6 V | 39 kΩ |
| 7 V | 75 kΩ |
| 8 V | 150 kΩ |
| 9 V | 300 kΩ |
| 10 V | 620 kΩ |
| 11 V | 910 kΩ |
| 12 V | Open / 悬空 |

> Disconnect power before changing FUNC. The source determines the available voltage and current. FS311B does not convert voltage. Verify VBUS before enabling a sensitive load, especially when the requested profile is missing.

## USB-C PD 受电端协议芯片

通过 FUNC 引脚设置目标电压。FS311B 上电时读取配置，经 CC1 和 CC2 与 USB-C 电源协商。例如，FUNC 对地接 300 kΩ 电阻可申请 9 V。

**SOT23-5** · VIN 3.3–21 V · 正常供电范围

| 申请电压 | FUNC → GND |
|---|---|
| 5 V | 18 kΩ |
| 6 V | 39 kΩ |
| 7 V | 75 kΩ |
| 8 V | 150 kΩ |
| 9 V | 300 kΩ |
| 10 V | 620 kΩ |
| 11 V | 910 kΩ |
| 12 V | Open / 悬空 |

> 更改 FUNC 配置前请先断电。可用电压和电流取决于电源能力。FS311B 不进行升降压。若电源缺少目标档位，请在开启敏感负载前确认实际 VBUS。

## Design notes · 设计提示

The 36 V VIN and 30 V CC ratings are absolute maximum values. See Table 3 for operating conditions. The requested voltage is subject to source capability. USB Type-A compatibility cannot be inferred from the Type-C application circuit.

VIN 36 V 和 CC 30 V 为极限值，正常工作条件见表 3。实际电压取决于电源能力。典型应用图仅展示 Type-C 接法，不能据此推断 Type-A 兼容性。

**Sales and technical support · 销售与技术支持** — [gejing@fastsoc.com](mailto:gejing@fastsoc.com)
