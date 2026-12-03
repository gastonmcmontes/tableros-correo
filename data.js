window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "03/12/2026 10:59 hs",
  "lastSyncMoment": "03/12/2026 12:55 hs",
  "lastUpdate": "03/12/2026 10:59 hs",
  "pureDayLabel": "Día Hábil Anterior (02/12/2026)",
  "monthLabel": "Mes en Curso Acumulado (Diciembre 2026)",
  "targets": {
    "sla_paqar": 95,
    "fv_paqar": 90,
    "sla_pas": 95,
    "fv_pas": 90,
    "sla_expreso": 95,
    "fv_expreso": 90
  },
  "regionalKpis": {
    "mes_anterior": {
      "periodName": "Mes en Curso",
      "periodCode": "mes_anterior",
      "periodDetail": "Acumulado Diciembre 2026",
      "totalVolume": 68033,
      "vencidos": 68033,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 68033,
        "paq_ar": 53482,
        "pas": 14551,
        "expreso": 2332
      },
      "sla_paqar": {
        "value": 96.57,
        "target": 95,
        "volume": 53482,
        "status": "ok",
        "delta": 1.57,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 98.46,
        "target": 95,
        "status": "ok",
        "delta": 3.46
      },
      "sla_expreso": {
        "value": 74.4,
        "target": 95,
        "volume": 2332,
        "status": "danger",
        "delta": -20.6
      },
      "fv_expreso": {
        "value": 83.59,
        "target": 90,
        "volume": 2332,
        "status": "danger",
        "delta": -6.41
      },
      "fv_paqar": {
        "value": 88.51,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.49
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 14551,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 14551,
        "status": "danger",
        "delta": -26.06
      },
      "fv_pas_final": {
        "value": 68.27,
        "target": 95,
        "status": "danger",
        "delta": -26.73
      }
    },
    "dia_puro": {
      "periodName": "Día Hábil Anterior",
      "periodCode": "dia_puro",
      "periodDetail": "02/12/2026 (Última jornada cerrada)",
      "totalVolume": 34511,
      "vencidos": 34511,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 34511,
        "paq_ar": 27307,
        "pas": 7204,
        "expreso": 1239
      },
      "sla_paqar": {
        "value": 96.39,
        "target": 95,
        "volume": 27307,
        "status": "ok",
        "delta": 1.39,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 98.5,
        "target": 95,
        "status": "ok",
        "delta": 3.5
      },
      "sla_expreso": {
        "value": 73.69,
        "target": 95,
        "volume": 1239,
        "status": "danger",
        "delta": -21.31
      },
      "fv_expreso": {
        "value": 85.26,
        "target": 90,
        "volume": 1239,
        "status": "danger",
        "delta": -4.74
      },
      "fv_paqar": {
        "value": 88.58,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1.42
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 7204,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 7204,
        "status": "danger",
        "delta": -25.92
      },
      "fv_pas_final": {
        "value": 50.69,
        "target": 95,
        "status": "danger",
        "delta": -44.31
      }
    }
  },
  "nodes": [
    {
      "id": "NODO_BHI",
      "code": "BHI",
      "name": "Bahía Blanca",
      "city": "Bahía Blanca",
      "mes_anterior": {
        "sla_paqar": {
          "value": 97.16,
          "target": 95,
          "delta": 2.16,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.15,
              "target": 95,
              "volume": 70078
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.02,
              "target": 95,
              "volume": 63766
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.46,
              "target": 95,
              "volume": 72144
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 92.29,
              "target": 95,
              "volume": 73579
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 94.68,
              "target": 95,
              "volume": 73822
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.51,
              "target": 95,
              "volume": 75598
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.74,
              "target": 95,
              "volume": 75600
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.24,
              "target": 95,
              "volume": 71195
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.3,
              "target": 95,
              "volume": 71429
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.96,
              "target": 95,
              "volume": 69386
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.06,
              "target": 95,
              "volume": 27532
            }
          ],
          "volume": 8616
        },
        "fv_paqar": {
          "value": 90.84,
          "target": 90,
          "delta": 0.84,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 37082
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.66,
              "target": 90,
              "volume": 33693
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.92,
              "target": 90,
              "volume": 36729
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 80.98,
              "target": 90,
              "volume": 38732
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.99,
              "target": 90,
              "volume": 39589
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 83,
              "target": 90,
              "volume": 40424
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 82.3,
              "target": 90,
              "volume": 41181
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.91,
              "target": 90,
              "volume": 39838
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.9,
              "target": 90,
              "volume": 40363
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.34,
              "target": 90,
              "volume": 39188
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 90.63,
              "target": 90,
              "volume": 15248
            }
          ],
          "volume": 8616
        },
        "sla_pas": {
          "value": 86.49,
          "target": 95,
          "delta": -8.51,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 83.84,
              "target": 95,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 74.39,
              "target": 95,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.24,
              "target": 95,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 68.37,
              "target": 95,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 77.62,
              "target": 95,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.31,
              "target": 95,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.35,
              "target": 95,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.92,
              "target": 95,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 88.17,
              "target": 95,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 80.66,
              "target": 95,
              "volume": 5717
            }
          ],
          "volume": 2509
        },
        "fv_pas": {
          "value": 74.73,
          "target": 90,
          "delta": -15.27,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 62.04,
              "target": 90,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.22,
              "target": 90,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.81,
              "target": 90,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 56.7,
              "target": 90,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 56.16,
              "target": 90,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.69,
              "target": 90,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.52,
              "target": 90,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 58.87,
              "target": 90,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.78,
              "target": 90,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 66.49,
              "target": 90,
              "volume": 5717
            }
          ],
          "volume": 2509
        },
        "sla_expreso": {
          "value": 64.03,
          "target": 95,
          "volume": 303,
          "status": "danger",
          "delta": -30.97
        },
        "fv_expreso": {
          "value": 86.71,
          "target": 90,
          "volume": 303,
          "status": "danger",
          "delta": -3.29
        },
        "volume": 11125,
        "q": {
          "total": 11125,
          "paq_ar": 8616,
          "pas": 2509,
          "expreso": 303
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.93,
          "target": 95,
          "delta": 1.93,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.66,
              "target": 95,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.55,
              "target": 95,
              "volume": 6496
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.77,
              "target": 95,
              "volume": 4799
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.01,
              "target": 95,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.64,
              "target": 95,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 95.91,
              "target": 95,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.33,
              "target": 95,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.19,
              "target": 95,
              "volume": 3485
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.39,
              "target": 95,
              "volume": 4181
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 96.93,
              "target": 95,
              "volume": 4435
            }
          ],
          "volume": 4435
        },
        "fv_paqar": {
          "value": 91.01,
          "target": 90,
          "delta": 1.01,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 90.87,
              "target": 90,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 90.02,
              "target": 90,
              "volume": 6496
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 90.48,
              "target": 90,
              "volume": 4799
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.97,
              "target": 90,
              "volume": 4352
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.43,
              "target": 90,
              "volume": 4108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.17,
              "target": 90,
              "volume": 3348
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.92,
              "target": 90,
              "volume": 3105
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 89.41,
              "target": 90,
              "volume": 3485
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 90.65,
              "target": 90,
              "volume": 4181
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 91.01,
              "target": 90,
              "volume": 4435
            }
          ],
          "volume": 4435
        },
        "sla_pas": {
          "value": 82.58,
          "target": 95,
          "delta": -12.42,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.94,
              "target": 95,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.1,
              "target": 95,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.5,
              "target": 95,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 81.27,
              "target": 95,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.23,
              "target": 95,
              "volume": 745
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.78,
              "target": 95,
              "volume": 949
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.1,
              "target": 95,
              "volume": 1135
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 86.01,
              "target": 95,
              "volume": 1441
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.12,
              "target": 95,
              "volume": 1327
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.84,
              "target": 95,
              "volume": 1182
            }
          ],
          "volume": 1182
        },
        "fv_pas": {
          "value": 73.35,
          "target": 90,
          "delta": -16.65,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.13,
              "target": 90,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 76.44,
              "target": 90,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.82,
              "target": 90,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 75.61,
              "target": 90,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 65.14,
              "target": 90,
              "volume": 745
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.66,
              "target": 90,
              "volume": 949
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 69.49,
              "target": 90,
              "volume": 1135
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 73.37,
              "target": 90,
              "volume": 1441
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 82.36,
              "target": 90,
              "volume": 1327
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 78.45,
              "target": 90,
              "volume": 1182
            }
          ],
          "volume": 1182
        },
        "sla_expreso": {
          "value": 64.63,
          "target": 95,
          "volume": 164,
          "status": "danger",
          "delta": -30.37,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.57,
              "target": 95,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 69.42,
              "target": 95,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 67.11,
              "target": 95,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.94,
              "target": 95,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 62.32,
              "target": 95,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 53.6,
              "target": 95,
              "volume": 125
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 67.84,
              "target": 95,
              "volume": 199
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 68.79,
              "target": 95,
              "volume": 157
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 63.31,
              "target": 95,
              "volume": 139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 64.63,
              "target": 95,
              "volume": 164
            }
          ]
        },
        "fv_expreso": {
          "value": 88.89,
          "target": 90,
          "volume": 164,
          "status": "warning",
          "delta": -1.11,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.07,
              "target": 90,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.57,
              "target": 90,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 86.46,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.32,
              "target": 90,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 85.06,
              "target": 90,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 83.54,
              "target": 90,
              "volume": 125
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.19,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 86.27,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 84.51,
              "target": 90,
              "volume": 139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.89,
              "target": 90,
              "volume": 164
            }
          ]
        },
        "volume": 5617,
        "q": {
          "total": 5617,
          "paq_ar": 4435,
          "pas": 1182,
          "expreso": 164
        }
      }
    },
    {
      "id": "NODO_LPG",
      "code": "LPG",
      "name": "La Plata",
      "city": "La Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 96.41,
          "target": 95,
          "delta": 1.41,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.46,
              "target": 95,
              "volume": 82461
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.85,
              "target": 95,
              "volume": 74197
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.15,
              "target": 95,
              "volume": 83466
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 90.08,
              "target": 95,
              "volume": 81715
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.99,
              "target": 95,
              "volume": 80758
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.22,
              "target": 95,
              "volume": 83953
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 97.17,
              "target": 95,
              "volume": 86097
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.44,
              "target": 95,
              "volume": 80773
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.2,
              "target": 95,
              "volume": 82730
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.37,
              "target": 95,
              "volume": 85428
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.95,
              "target": 95,
              "volume": 33660
            }
          ],
          "volume": 10596
        },
        "fv_paqar": {
          "value": 89.1,
          "target": 90,
          "delta": -0.9,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.91,
              "target": 90,
              "volume": 41857
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.89,
              "target": 90,
              "volume": 37312
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.48,
              "target": 90,
              "volume": 40756
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 77.5,
              "target": 90,
              "volume": 39350
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 79.57,
              "target": 90,
              "volume": 38893
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 81.81,
              "target": 90,
              "volume": 40357
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.8,
              "target": 90,
              "volume": 42126
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 81.89,
              "target": 90,
              "volume": 40273
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.9,
              "target": 90,
              "volume": 42326
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 87.97,
              "target": 90,
              "volume": 43599
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.36,
              "target": 90,
              "volume": 16372
            }
          ],
          "volume": 10596
        },
        "sla_pas": {
          "value": 97.57,
          "target": 95,
          "delta": 2.57,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.52,
              "target": 95,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 92.34,
              "target": 95,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 85.84,
              "target": 95,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.49,
              "target": 95,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.15,
              "target": 95,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 91.93,
              "target": 95,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 92.69,
              "target": 95,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 94.92,
              "target": 95,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.12,
              "target": 95,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.86,
              "target": 95,
              "volume": 9142
            }
          ],
          "volume": 2887
        },
        "fv_pas": {
          "value": 63.8,
          "target": 90,
          "delta": -26.2,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.97,
              "target": 90,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 56.97,
              "target": 90,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 53.44,
              "target": 90,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 54.41,
              "target": 90,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 52.97,
              "target": 90,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 53.7,
              "target": 90,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 54.79,
              "target": 90,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.36,
              "target": 90,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.76,
              "target": 90,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 63.98,
              "target": 90,
              "volume": 9142
            }
          ],
          "volume": 2887
        },
        "sla_expreso": {
          "value": 73.05,
          "target": 95,
          "volume": 475,
          "status": "danger",
          "delta": -21.95
        },
        "fv_expreso": {
          "value": 85.97,
          "target": 90,
          "volume": 475,
          "status": "danger",
          "delta": -4.03
        },
        "volume": 13483,
        "q": {
          "total": 13483,
          "paq_ar": 10596,
          "pas": 2887,
          "expreso": 475
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.39,
          "target": 95,
          "delta": 0.39,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.4,
              "target": 95,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.68,
              "target": 95,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.12,
              "target": 95,
              "volume": 5933
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 96.72,
              "target": 95,
              "volume": 4993
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.49,
              "target": 95,
              "volume": 4905
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.77,
              "target": 95,
              "volume": 4169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.02,
              "target": 95,
              "volume": 3795
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.69,
              "target": 95,
              "volume": 3835
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.47,
              "target": 95,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 95.39,
              "target": 95,
              "volume": 5378
            }
          ],
          "volume": 5378
        },
        "fv_paqar": {
          "value": 89.66,
          "target": 90,
          "delta": -0.34,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.02,
              "target": 90,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.04,
              "target": 90,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.7,
              "target": 90,
              "volume": 5933
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.97,
              "target": 90,
              "volume": 4993
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.21,
              "target": 90,
              "volume": 4905
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.69,
              "target": 90,
              "volume": 4169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 90.17,
              "target": 90,
              "volume": 3795
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.12,
              "target": 90,
              "volume": 3835
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.54,
              "target": 90,
              "volume": 5218
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 89.66,
              "target": 90,
              "volume": 5378
            }
          ],
          "volume": 5378
        },
        "sla_pas": {
          "value": 97.68,
          "target": 95,
          "delta": 2.68,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.53,
              "target": 95,
              "volume": 1486
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.09,
              "target": 95,
              "volume": 1736
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 99.06,
              "target": 95,
              "volume": 1617
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 94.74,
              "target": 95,
              "volume": 1298
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.52,
              "target": 95,
              "volume": 1814
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.04,
              "target": 95,
              "volume": 1482
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 94.39,
              "target": 95,
              "volume": 2155
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 94.13,
              "target": 95,
              "volume": 1784
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.85,
              "target": 95,
              "volume": 1854
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.63,
              "target": 95,
              "volume": 1033
            }
          ],
          "volume": 1033
        },
        "fv_pas": {
          "value": 66.02,
          "target": 90,
          "delta": -23.98,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.3,
              "target": 90,
              "volume": 1486
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.56,
              "target": 90,
              "volume": 1736
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.5,
              "target": 90,
              "volume": 1617
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 70,
              "target": 90,
              "volume": 1298
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.99,
              "target": 90,
              "volume": 1814
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 77.09,
              "target": 90,
              "volume": 1482
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 66.23,
              "target": 90,
              "volume": 2155
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 59.96,
              "target": 90,
              "volume": 1784
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 68.41,
              "target": 90,
              "volume": 1854
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 63.57,
              "target": 90,
              "volume": 1033
            }
          ],
          "volume": 1033
        },
        "sla_expreso": {
          "value": 70.59,
          "target": 95,
          "volume": 255,
          "status": "danger",
          "delta": -24.41,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 84.05,
              "target": 95,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.34,
              "target": 95,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.97,
              "target": 95,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.92,
              "target": 95,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 77.25,
              "target": 95,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 78.44,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 86.4,
              "target": 95,
              "volume": 353
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.31,
              "target": 95,
              "volume": 259
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 75.91,
              "target": 95,
              "volume": 220
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.59,
              "target": 95,
              "volume": 255
            }
          ]
        },
        "fv_expreso": {
          "value": 90,
          "target": 90,
          "volume": 255,
          "status": "ok",
          "delta": 0,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 94.74,
              "target": 90,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 93.1,
              "target": 90,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.28,
              "target": 90,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.35,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.51,
              "target": 90,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 84.38,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.5,
              "target": 90,
              "volume": 353
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 87.22,
              "target": 90,
              "volume": 259
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 81.98,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90,
              "target": 90,
              "volume": 255
            }
          ]
        },
        "volume": 6411,
        "q": {
          "total": 6411,
          "paq_ar": 5378,
          "pas": 1033,
          "expreso": 255
        }
      }
    },
    {
      "id": "NODO_MDQ",
      "code": "MDQ",
      "name": "Mar del Plata",
      "city": "Mar del Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 94.18,
          "target": 95,
          "delta": -0.82,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.84,
              "target": 95,
              "volume": 86454
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.13,
              "target": 95,
              "volume": 76300
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.36,
              "target": 95,
              "volume": 79685
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 95.28,
              "target": 95,
              "volume": 75540
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.68,
              "target": 95,
              "volume": 74998
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 96.73,
              "target": 95,
              "volume": 76436
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.92,
              "target": 95,
              "volume": 77506
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.15,
              "target": 95,
              "volume": 73811
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 96.6,
              "target": 95,
              "volume": 75153
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.58,
              "target": 95,
              "volume": 75025
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.45,
              "target": 95,
              "volume": 29144
            }
          ],
          "volume": 9512
        },
        "fv_paqar": {
          "value": 88.57,
          "target": 90,
          "delta": -1.43,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.52,
              "target": 90,
              "volume": 50785
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.55,
              "target": 90,
              "volume": 44561
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 80.47,
              "target": 90,
              "volume": 45545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.95,
              "target": 90,
              "volume": 43427
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.08,
              "target": 90,
              "volume": 43578
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 84.09,
              "target": 90,
              "volume": 44326
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.12,
              "target": 90,
              "volume": 45418
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 85.86,
              "target": 90,
              "volume": 43806
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 90.8,
              "target": 90,
              "volume": 44866
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 91.17,
              "target": 90,
              "volume": 44875
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 88.56,
              "target": 90,
              "volume": 16768
            }
          ],
          "volume": 9512
        },
        "sla_pas": {
          "value": 86.52,
          "target": 95,
          "delta": -8.48,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.17,
              "target": 95,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 66.55,
              "target": 95,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 88.87,
              "target": 95,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.45,
              "target": 95,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 75.95,
              "target": 95,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 85.77,
              "target": 95,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.18,
              "target": 95,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.86,
              "target": 95,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 93.68,
              "target": 95,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 79.54,
              "target": 95,
              "volume": 8168
            }
          ],
          "volume": 3443
        },
        "fv_pas": {
          "value": 57.39,
          "target": 90,
          "delta": -32.61,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.55,
              "target": 90,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 52.05,
              "target": 90,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 44.92,
              "target": 90,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 49.07,
              "target": 90,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 48.33,
              "target": 90,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 48.14,
              "target": 90,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 48.86,
              "target": 90,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 49.5,
              "target": 90,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 55.59,
              "target": 90,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 59.12,
              "target": 90,
              "volume": 8168
            }
          ],
          "volume": 3443
        },
        "sla_expreso": {
          "value": 67.62,
          "target": 95,
          "volume": 383,
          "status": "danger",
          "delta": -27.38
        },
        "fv_expreso": {
          "value": 88.17,
          "target": 90,
          "volume": 383,
          "status": "warning",
          "delta": -1.83
        },
        "volume": 12955,
        "q": {
          "total": 12955,
          "paq_ar": 9512,
          "pas": 3443,
          "expreso": 383
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.79,
          "target": 95,
          "delta": -0.21,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.94,
              "target": 95,
              "volume": 5726
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.72,
              "target": 95,
              "volume": 6618
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 98.24,
              "target": 95,
              "volume": 5401
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.96,
              "target": 95,
              "volume": 4373
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.83,
              "target": 95,
              "volume": 4417
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 96.75,
              "target": 95,
              "volume": 3605
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.2,
              "target": 95,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.79,
              "target": 95,
              "volume": 4115
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 93.52,
              "target": 95,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 94.79,
              "target": 95,
              "volume": 4899
            }
          ],
          "volume": 4899
        },
        "fv_paqar": {
          "value": 88.93,
          "target": 90,
          "delta": -1.07,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.87,
              "target": 90,
              "volume": 5726
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.89,
              "target": 90,
              "volume": 6618
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.62,
              "target": 90,
              "volume": 5401
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.66,
              "target": 90,
              "volume": 4373
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 87.2,
              "target": 90,
              "volume": 4417
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.15,
              "target": 90,
              "volume": 3605
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 87.81,
              "target": 90,
              "volume": 3465
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 86.39,
              "target": 90,
              "volume": 4115
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.21,
              "target": 90,
              "volume": 4613
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.93,
              "target": 90,
              "volume": 4899
            }
          ],
          "volume": 4899
        },
        "sla_pas": {
          "value": 86.87,
          "target": 95,
          "delta": -8.13,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 79.96,
              "target": 95,
              "volume": 807
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.91,
              "target": 95,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 76.11,
              "target": 95,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.93,
              "target": 95,
              "volume": 1221
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 78.06,
              "target": 95,
              "volume": 1202
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.05,
              "target": 95,
              "volume": 741
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.67,
              "target": 95,
              "volume": 1186
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 78.1,
              "target": 95,
              "volume": 2158
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 80.45,
              "target": 95,
              "volume": 1326
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 80.38,
              "target": 95,
              "volume": 2117
            }
          ],
          "volume": 2117
        },
        "fv_pas": {
          "value": 57.39,
          "target": 90,
          "delta": -32.61,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 65.27,
              "target": 90,
              "volume": 807
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 64.27,
              "target": 90,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 59.91,
              "target": 90,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.86,
              "target": 90,
              "volume": 1221
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 69.17,
              "target": 90,
              "volume": 1202
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 67.85,
              "target": 90,
              "volume": 741
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 71.54,
              "target": 90,
              "volume": 1186
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 65.84,
              "target": 90,
              "volume": 2158
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 56.85,
              "target": 90,
              "volume": 1326
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 53.33,
              "target": 90,
              "volume": 2117
            }
          ],
          "volume": 2117
        },
        "sla_expreso": {
          "value": 66.83,
          "target": 95,
          "volume": 199,
          "status": "danger",
          "delta": -28.17,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.27,
              "target": 95,
              "volume": 192
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 78.3,
              "target": 95,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 80.92,
              "target": 95,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 82.05,
              "target": 95,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 69.52,
              "target": 95,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.67,
              "target": 95,
              "volume": 165
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 84.1,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 80.9,
              "target": 95,
              "volume": 199
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 68.48,
              "target": 95,
              "volume": 184
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 66.83,
              "target": 95,
              "volume": 199
            }
          ]
        },
        "fv_expreso": {
          "value": 90.91,
          "target": 90,
          "volume": 199,
          "status": "ok",
          "delta": 0.91,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 77.78,
              "target": 90,
              "volume": 192
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.33,
              "target": 90,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 79.82,
              "target": 90,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 80.61,
              "target": 90,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 80.27,
              "target": 90,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 75.53,
              "target": 90,
              "volume": 165
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 82.35,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 83.33,
              "target": 90,
              "volume": 199
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 85.71,
              "target": 90,
              "volume": 184
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 90.91,
              "target": 90,
              "volume": 199
            }
          ]
        },
        "volume": 7016,
        "q": {
          "total": 7016,
          "paq_ar": 4899,
          "pas": 2117,
          "expreso": 199
        }
      }
    },
    {
      "id": "NODO_MER",
      "code": "MER",
      "name": "Mercedes",
      "city": "Mercedes",
      "mes_anterior": {
        "sla_paqar": {
          "value": 97.35,
          "target": 95,
          "delta": 2.35,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.8,
              "target": 95,
              "volume": 73117
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.29,
              "target": 95,
              "volume": 63166
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.99,
              "target": 95,
              "volume": 72545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.59,
              "target": 95,
              "volume": 73657
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.63,
              "target": 95,
              "volume": 72489
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.02,
              "target": 95,
              "volume": 78437
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.09,
              "target": 95,
              "volume": 77541
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.38,
              "target": 95,
              "volume": 73128
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.8,
              "target": 95,
              "volume": 74260
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.77,
              "target": 95,
              "volume": 74312
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.78,
              "target": 95,
              "volume": 29676
            }
          ],
          "volume": 9244
        },
        "fv_paqar": {
          "value": 88.79,
          "target": 90,
          "delta": -1.21,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 44335
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 82.04,
              "target": 90,
              "volume": 37469
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.07,
              "target": 90,
              "volume": 41694
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.56,
              "target": 90,
              "volume": 43359
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.54,
              "target": 90,
              "volume": 43639
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.45,
              "target": 90,
              "volume": 47178
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.87,
              "target": 90,
              "volume": 47241
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 83.35,
              "target": 90,
              "volume": 45784
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.7,
              "target": 90,
              "volume": 46657
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 86.9,
              "target": 90,
              "volume": 46992
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.91,
              "target": 90,
              "volume": 18495
            }
          ],
          "volume": 9244
        },
        "sla_pas": {
          "value": 94.17,
          "target": 95,
          "delta": -0.83,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.53,
              "target": 95,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 83.74,
              "target": 95,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.6,
              "target": 95,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.61,
              "target": 95,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 87.35,
              "target": 95,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 87.94,
              "target": 95,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 88.88,
              "target": 95,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 94.75,
              "target": 95,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 91.64,
              "target": 95,
              "volume": 6541
            }
          ],
          "volume": 2689
        },
        "fv_pas": {
          "value": 71.33,
          "target": 90,
          "delta": -18.67,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 59.05,
              "target": 90,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 57.27,
              "target": 90,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 55.24,
              "target": 90,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 55.86,
              "target": 90,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 55.72,
              "target": 90,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.88,
              "target": 90,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.94,
              "target": 90,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.72,
              "target": 90,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.02,
              "target": 90,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 69.97,
              "target": 90,
              "volume": 6541
            }
          ],
          "volume": 2689
        },
        "sla_expreso": {
          "value": 76.84,
          "target": 95,
          "volume": 380,
          "status": "danger",
          "delta": -18.16
        },
        "fv_expreso": {
          "value": 82.43,
          "target": 90,
          "volume": 380,
          "status": "danger",
          "delta": -7.57
        },
        "volume": 11933,
        "q": {
          "total": 11933,
          "paq_ar": 9244,
          "pas": 2689,
          "expreso": 380
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.32,
          "target": 95,
          "delta": 2.32,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.49,
              "target": 95,
              "volume": 5060
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.3,
              "target": 95,
              "volume": 4924
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.11,
              "target": 95,
              "volume": 4598
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.48,
              "target": 95,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.59,
              "target": 95,
              "volume": 3654
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.61,
              "target": 95,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 96.94,
              "target": 95,
              "volume": 3461
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 97.38,
              "target": 95,
              "volume": 4536
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 97.32,
              "target": 95,
              "volume": 4708
            }
          ],
          "volume": 4708
        },
        "fv_paqar": {
          "value": 88.79,
          "target": 90,
          "delta": -1.21,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 88.82,
              "target": 90,
              "volume": 5060
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.76,
              "target": 90,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 89.24,
              "target": 90,
              "volume": 4924
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.9,
              "target": 90,
              "volume": 4598
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.15,
              "target": 90,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 89.52,
              "target": 90,
              "volume": 3654
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 89.33,
              "target": 90,
              "volume": 3466
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 90,
              "target": 90,
              "volume": 3461
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 88.79,
              "target": 90,
              "volume": 4536
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.79,
              "target": 90,
              "volume": 4708
            }
          ],
          "volume": 4708
        },
        "sla_pas": {
          "value": 92.01,
          "target": 95,
          "delta": -2.99,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.33,
              "target": 95,
              "volume": 930
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.62,
              "target": 95,
              "volume": 1189
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 93.97,
              "target": 95,
              "volume": 1219
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.58,
              "target": 95,
              "volume": 1107
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 91.26,
              "target": 95,
              "volume": 853
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.29,
              "target": 95,
              "volume": 615
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 91.34,
              "target": 95,
              "volume": 1196
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.56,
              "target": 95,
              "volume": 1667
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 91.96,
              "target": 95,
              "volume": 1421
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 85.39,
              "target": 95,
              "volume": 1268
            }
          ],
          "volume": 1268
        },
        "fv_pas": {
          "value": 73.03,
          "target": 90,
          "delta": -16.97,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.12,
              "target": 90,
              "volume": 930
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 75.51,
              "target": 90,
              "volume": 1189
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.19,
              "target": 90,
              "volume": 1219
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 72.19,
              "target": 90,
              "volume": 1107
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 66.98,
              "target": 90,
              "volume": 853
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 72.39,
              "target": 90,
              "volume": 615
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 76.68,
              "target": 90,
              "volume": 1196
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 71.86,
              "target": 90,
              "volume": 1667
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 74.58,
              "target": 90,
              "volume": 1421
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 70.65,
              "target": 90,
              "volume": 1268
            }
          ],
          "volume": 1268
        },
        "sla_expreso": {
          "value": 78.12,
          "target": 95,
          "volume": 224,
          "status": "danger",
          "delta": -16.88,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 77.9,
              "target": 95,
              "volume": 181
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.45,
              "target": 95,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 84.02,
              "target": 95,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.62,
              "target": 95,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.95,
              "target": 95,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.25,
              "target": 95,
              "volume": 169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 86.2,
              "target": 95,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 77.51,
              "target": 95,
              "volume": 209
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 75,
              "target": 95,
              "volume": 156
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 78.12,
              "target": 95,
              "volume": 224
            }
          ]
        },
        "fv_expreso": {
          "value": 83.59,
          "target": 90,
          "volume": 224,
          "status": "danger",
          "delta": -6.41,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.21,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.8,
              "target": 90,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 83.33,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 83.67,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.89,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.09,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.65,
              "target": 90,
              "volume": 326
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 82.95,
              "target": 90,
              "volume": 209
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 80.85,
              "target": 90,
              "volume": 156
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 83.59,
              "target": 90,
              "volume": 224
            }
          ]
        },
        "volume": 5976,
        "q": {
          "total": 5976,
          "paq_ar": 4708,
          "pas": 1268,
          "expreso": 224
        }
      }
    },
    {
      "id": "NODO_PER",
      "code": "PER",
      "name": "Pergamino",
      "city": "Pergamino",
      "mes_anterior": {
        "sla_paqar": {
          "value": 97.77,
          "target": 95,
          "delta": 2.77,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.31,
              "target": 95,
              "volume": 79043
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.31,
              "target": 95,
              "volume": 71127
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.76,
              "target": 95,
              "volume": 80807
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.6,
              "target": 95,
              "volume": 81807
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.7,
              "target": 95,
              "volume": 83557
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.18,
              "target": 95,
              "volume": 88394
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.04,
              "target": 95,
              "volume": 84967
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.47,
              "target": 95,
              "volume": 84234
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 98.5,
              "target": 95,
              "volume": 88340
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 98.31,
              "target": 95,
              "volume": 90547
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 98,
              "target": 95,
              "volume": 34843
            }
          ],
          "volume": 11143
        },
        "fv_paqar": {
          "value": 88.03,
          "target": 90,
          "delta": -1.97,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 74.85,
              "target": 90,
              "volume": 53260
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.92,
              "target": 90,
              "volume": 47614
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.58,
              "target": 90,
              "volume": 54241
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.18,
              "target": 90,
              "volume": 54133
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 86.21,
              "target": 90,
              "volume": 55284
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 86.41,
              "target": 90,
              "volume": 58303
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 86.35,
              "target": 90,
              "volume": 55886
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 86.46,
              "target": 90,
              "volume": 57251
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 87.4,
              "target": 90,
              "volume": 60287
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.28,
              "target": 90,
              "volume": 61938
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.61,
              "target": 90,
              "volume": 23390
            }
          ],
          "volume": 11143
        },
        "sla_pas": {
          "value": 96.45,
          "target": 95,
          "delta": 1.45,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 92.41,
              "target": 95,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 87.19,
              "target": 95,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 91.3,
              "target": 95,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 90.68,
              "target": 95,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.54,
              "target": 95,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 94.72,
              "target": 95,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.88,
              "target": 95,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.73,
              "target": 95,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.34,
              "target": 95,
              "volume": 6517
            }
          ],
          "volume": 2962
        },
        "fv_pas": {
          "value": 66.61,
          "target": 90,
          "delta": -23.39,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.37,
              "target": 90,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 58.42,
              "target": 90,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.59,
              "target": 90,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 59.79,
              "target": 90,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 57.71,
              "target": 90,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 59.56,
              "target": 90,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 59.69,
              "target": 90,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 60.63,
              "target": 90,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.14,
              "target": 90,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 61.29,
              "target": 90,
              "volume": 6517
            }
          ],
          "volume": 2962
        },
        "sla_expreso": {
          "value": 84.43,
          "target": 95,
          "volume": 687,
          "status": "danger",
          "delta": -10.57
        },
        "fv_expreso": {
          "value": 80.89,
          "target": 90,
          "volume": 687,
          "status": "danger",
          "delta": -9.11
        },
        "volume": 14105,
        "q": {
          "total": 14105,
          "paq_ar": 11143,
          "pas": 2962,
          "expreso": 687
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.49,
          "target": 95,
          "delta": 2.49,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.32,
              "target": 95,
              "volume": 6129
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 98.27,
              "target": 95,
              "volume": 8314
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.89,
              "target": 95,
              "volume": 7100
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.62,
              "target": 95,
              "volume": 5593
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.57,
              "target": 95,
              "volume": 5422
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 98.35,
              "target": 95,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 97.71,
              "target": 95,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.75,
              "target": 95,
              "volume": 4440
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 98.07,
              "target": 95,
              "volume": 5488
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 97.49,
              "target": 95,
              "volume": 5655
            }
          ],
          "volume": 5655
        },
        "fv_paqar": {
          "value": 88.11,
          "target": 90,
          "delta": -1.89,
          "status": "warning",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.84,
              "target": 90,
              "volume": 6129
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.42,
              "target": 90,
              "volume": 8314
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.85,
              "target": 90,
              "volume": 7100
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 90.15,
              "target": 90,
              "volume": 5593
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.43,
              "target": 90,
              "volume": 5422
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.82,
              "target": 90,
              "volume": 4433
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 88.17,
              "target": 90,
              "volume": 4277
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.48,
              "target": 90,
              "volume": 4440
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 87.95,
              "target": 90,
              "volume": 5488
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 88.11,
              "target": 90,
              "volume": 5655
            }
          ],
          "volume": 5655
        },
        "sla_pas": {
          "value": 95.56,
          "target": 95,
          "delta": 0.56,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 98.29,
              "target": 95,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 96.68,
              "target": 95,
              "volume": 1395
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.36,
              "target": 95,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 85.89,
              "target": 95,
              "volume": 1147
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.87,
              "target": 95,
              "volume": 1109
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.79,
              "target": 95,
              "volume": 1295
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 93.35,
              "target": 95,
              "volume": 1487
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 93.48,
              "target": 95,
              "volume": 959
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 94.14,
              "target": 95,
              "volume": 1384
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 84.67,
              "target": 95,
              "volume": 1578
            }
          ],
          "volume": 1578
        },
        "fv_pas": {
          "value": 66.16,
          "target": 90,
          "delta": -23.84,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 74.28,
              "target": 90,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.17,
              "target": 90,
              "volume": 1395
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 64.2,
              "target": 90,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 62.12,
              "target": 90,
              "volume": 1147
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 68.9,
              "target": 90,
              "volume": 1109
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.06,
              "target": 90,
              "volume": 1295
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 65.35,
              "target": 90,
              "volume": 1487
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 73.07,
              "target": 90,
              "volume": 959
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 76.07,
              "target": 90,
              "volume": 1384
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 74.98,
              "target": 90,
              "volume": 1578
            }
          ],
          "volume": 1578
        },
        "sla_expreso": {
          "value": 83.24,
          "target": 95,
          "volume": 346,
          "status": "danger",
          "delta": -11.76,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.24,
              "target": 95,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.66,
              "target": 95,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.32,
              "target": 95,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.43,
              "target": 95,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.17,
              "target": 95,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 91.99,
              "target": 95,
              "volume": 312
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 91.16,
              "target": 95,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.04,
              "target": 95,
              "volume": 381
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 85.63,
              "target": 95,
              "volume": 341
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 83.24,
              "target": 95,
              "volume": 346
            }
          ]
        },
        "fv_expreso": {
          "value": 83.8,
          "target": 90,
          "volume": 346,
          "status": "danger",
          "delta": -6.2,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 67.7,
              "target": 90,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.53,
              "target": 90,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 74.09,
              "target": 90,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 84.36,
              "target": 90,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 83.26,
              "target": 90,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.57,
              "target": 90,
              "volume": 312
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.93,
              "target": 90,
              "volume": 543
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 79.39,
              "target": 90,
              "volume": 381
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 78.02,
              "target": 90,
              "volume": 341
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 83.8,
              "target": 90,
              "volume": 346
            }
          ]
        },
        "volume": 7233,
        "q": {
          "total": 7233,
          "paq_ar": 5655,
          "pas": 1578,
          "expreso": 346
        }
      }
    },
    {
      "id": "NODO_RSA",
      "code": "RSA",
      "name": "Santa Rosa",
      "city": "Santa Rosa",
      "mes_anterior": {
        "sla_paqar": {
          "value": 96.29,
          "target": 95,
          "delta": 1.29,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.88,
              "target": 95,
              "volume": 32797
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.94,
              "target": 95,
              "volume": 30089
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.95,
              "target": 95,
              "volume": 35374
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 96.69,
              "target": 95,
              "volume": 34410
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 96.79,
              "target": 95,
              "volume": 34903
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.24,
              "target": 95,
              "volume": 37580
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.86,
              "target": 95,
              "volume": 37351
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 96.84,
              "target": 95,
              "volume": 33782
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.1,
              "target": 95,
              "volume": 33721
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.75,
              "target": 95,
              "volume": 33251
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.81,
              "target": 95,
              "volume": 15040
            }
          ],
          "volume": 4371
        },
        "fv_paqar": {
          "value": 83.75,
          "target": 90,
          "delta": -6.25,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 72.99,
              "target": 90,
              "volume": 18286
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 71.9,
              "target": 90,
              "volume": 16079
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.69,
              "target": 90,
              "volume": 18268
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 71.94,
              "target": 90,
              "volume": 18397
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 71.03,
              "target": 90,
              "volume": 18946
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 79.99,
              "target": 90,
              "volume": 20767
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 79.43,
              "target": 90,
              "volume": 21389
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 80.87,
              "target": 90,
              "volume": 20029
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 82.7,
              "target": 90,
              "volume": 20678
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 83.14,
              "target": 90,
              "volume": 20420
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 86.32,
              "target": 90,
              "volume": 8978
            }
          ],
          "volume": 4371
        },
        "sla_pas": {
          "value": 81.97,
          "target": 95,
          "delta": -13.03,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 75.54,
              "target": 95,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 55.1,
              "target": 95,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 73.42,
              "target": 95,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 70.74,
              "target": 95,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.46,
              "target": 95,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 67.88,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 76.2,
              "target": 95,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 74.67,
              "target": 95,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 78.21,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70,
              "target": 95,
              "volume": 360
            }
          ],
          "volume": 61
        },
        "fv_pas": {
          "value": 67.21,
          "target": 90,
          "delta": -22.79,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.77,
              "target": 90,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 51.54,
              "target": 90,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 59.46,
              "target": 90,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 62.16,
              "target": 90,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 59.88,
              "target": 90,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 61.44,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 62.92,
              "target": 90,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.89,
              "target": 90,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 60.55,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70.56,
              "target": 90,
              "volume": 360
            }
          ],
          "volume": 61
        },
        "sla_expreso": {
          "value": 60.58,
          "target": 95,
          "volume": 104,
          "status": "danger",
          "delta": -34.42
        },
        "fv_expreso": {
          "value": 69.77,
          "target": 90,
          "volume": 104,
          "status": "danger",
          "delta": -20.23
        },
        "volume": 4432,
        "q": {
          "total": 4432,
          "paq_ar": 4371,
          "pas": 61,
          "expreso": 104
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.42,
          "target": 95,
          "delta": 1.42,
          "status": "ok",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 96.69,
              "target": 95,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.8,
              "target": 95,
              "volume": 1773
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.26,
              "target": 95,
              "volume": 2045
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.71,
              "target": 95,
              "volume": 1965
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.08,
              "target": 95,
              "volume": 1711
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.55,
              "target": 95,
              "volume": 1420
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 97.15,
              "target": 95,
              "volume": 1508
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 96.17,
              "target": 95,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 96.42,
              "target": 95,
              "volume": 2232
            }
          ],
          "volume": 2232
        },
        "fv_paqar": {
          "value": 82.37,
          "target": 90,
          "delta": -7.63,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.13,
              "target": 90,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.29,
              "target": 90,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 82.44,
              "target": 90,
              "volume": 1773
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.07,
              "target": 90,
              "volume": 2045
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.16,
              "target": 90,
              "volume": 1965
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.5,
              "target": 90,
              "volume": 1711
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 85.62,
              "target": 90,
              "volume": 1420
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 85.6,
              "target": 90,
              "volume": 1508
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 85.24,
              "target": 90,
              "volume": 2139
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 82.37,
              "target": 90,
              "volume": 2232
            }
          ],
          "volume": 2232
        },
        "sla_pas": {
          "value": 80.77,
          "target": 95,
          "delta": -14.23,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.53,
              "target": 95,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 95.4,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.24,
              "target": 95,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.67,
              "target": 95,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.1,
              "target": 95,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 76.39,
              "target": 95,
              "volume": 44
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 96.88,
              "target": 95,
              "volume": 62
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 88.1,
              "target": 95,
              "volume": 64
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 84.17,
              "target": 95,
              "volume": 35
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 75,
              "target": 95,
              "volume": 26
            }
          ],
          "volume": 26
        },
        "fv_pas": {
          "value": 65.38,
          "target": 90,
          "delta": -24.62,
          "status": "danger",
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 52.24,
              "target": 90,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 54.26,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 62.33,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 49,
              "target": 90,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 60.24,
              "target": 90,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 69.93,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 64.29,
              "target": 90,
              "volume": 62
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 58.09,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 70,
              "target": 90,
              "volume": 35
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 72.62,
              "target": 90,
              "volume": 26
            }
          ],
          "volume": 26
        },
        "sla_expreso": {
          "value": 60.78,
          "target": 95,
          "volume": 51,
          "status": "danger",
          "delta": -34.22,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.04,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.09,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.05,
              "target": 95,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 65.79,
              "target": 95,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 50,
              "target": 95,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 54,
              "target": 95,
              "volume": 50
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 61.43,
              "target": 95,
              "volume": 70
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 64.91,
              "target": 95,
              "volume": 57
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 60.38,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 60.78,
              "target": 95,
              "volume": 51
            }
          ]
        },
        "fv_expreso": {
          "value": 45,
          "target": 90,
          "volume": 51,
          "status": "danger",
          "delta": -45,
          "series": [
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 67.74,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 66.67,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 58.33,
              "target": 90,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 57.14,
              "target": 90,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 83.33,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.48,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "27 Nov",
              "isoDate": "2026-11-27",
              "value": 67.39,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "30 Nov",
              "isoDate": "2026-11-30",
              "value": 78.57,
              "target": 90,
              "volume": 57
            },
            {
              "dateLabel": "1 Dic",
              "isoDate": "2026-12-01",
              "value": 91.3,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "2 Dic",
              "isoDate": "2026-12-02",
              "value": 45,
              "target": 90,
              "volume": 51
            }
          ]
        },
        "volume": 2258,
        "q": {
          "total": 2258,
          "paq_ar": 2232,
          "pas": 26,
          "expreso": 51
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "18 Nov",
          97.5,
          29556
        ],
        [
          "19 Nov",
          97.84,
          38061
        ],
        [
          "20 Nov",
          97.52,
          29930
        ],
        [
          "24 Nov",
          97.28,
          25954
        ],
        [
          "25 Nov",
          97.44,
          25159
        ],
        [
          "26 Nov",
          97.33,
          20920
        ],
        [
          "27 Nov",
          96.97,
          19528
        ],
        [
          "30 Nov",
          97.09,
          20844
        ],
        [
          "1 Dic",
          96.76,
          26175
        ],
        [
          "2 Dic",
          96.39,
          27307
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          95.43,
          423950
        ],
        [
          "Feb",
          96.54,
          378645
        ],
        [
          "Mar",
          97.13,
          424021
        ],
        [
          "Abr",
          94.72,
          420708
        ],
        [
          "May",
          96.39,
          420527
        ],
        [
          "Jun",
          97.52,
          440398
        ],
        [
          "Jul",
          97.36,
          439062
        ],
        [
          "Ago",
          97.68,
          416923
        ],
        [
          "Sep",
          97.1,
          425633
        ],
        [
          "Oct",
          97.23,
          427949
        ],
        [
          "Nov",
          97.4,
          169895
        ]
      ]
    },
    "fvPaq": {
      "Último día operativo": [
        [
          "18 Nov",
          87.97,
          29556
        ],
        [
          "19 Nov",
          88.45,
          38061
        ],
        [
          "20 Nov",
          88.73,
          29930
        ],
        [
          "24 Nov",
          88.98,
          25954
        ],
        [
          "25 Nov",
          88.49,
          25159
        ],
        [
          "26 Nov",
          88.67,
          20920
        ],
        [
          "27 Nov",
          88.57,
          19528
        ],
        [
          "30 Nov",
          88.23,
          20844
        ],
        [
          "1 Dic",
          88.43,
          26175
        ],
        [
          "2 Dic",
          88.58,
          27307
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          78.71,
          245605
        ],
        [
          "Feb",
          80.7,
          216728
        ],
        [
          "Mar",
          78.94,
          237233
        ],
        [
          "Abr",
          80.03,
          237398
        ],
        [
          "May",
          81.29,
          239929
        ],
        [
          "Jun",
          83.07,
          251355
        ],
        [
          "Jul",
          83.11,
          253241
        ],
        [
          "Ago",
          84.33,
          246981
        ],
        [
          "Sep",
          87,
          255177
        ],
        [
          "Oct",
          88.47,
          257012
        ],
        [
          "Nov",
          89.31,
          99251
        ]
      ]
    },
    "slaPas": {
      "Último día operativo": [
        [
          "18 Nov",
          95.35,
          5253
        ],
        [
          "19 Nov",
          94.79,
          6614
        ],
        [
          "20 Nov",
          91.71,
          6288
        ],
        [
          "24 Nov",
          91.06,
          5585
        ],
        [
          "25 Nov",
          93.39,
          5748
        ],
        [
          "26 Nov",
          90.24,
          5126
        ],
        [
          "27 Nov",
          95.85,
          7221
        ],
        [
          "30 Nov",
          93.76,
          8073
        ],
        [
          "1 Dic",
          93.72,
          7347
        ],
        [
          "2 Dic",
          90.5,
          7204
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          90.87,
          100641
        ],
        [
          "Mar",
          80.52,
          196459
        ],
        [
          "Abr",
          86.48,
          209493
        ],
        [
          "May",
          82.89,
          198482
        ],
        [
          "Jun",
          84.86,
          231784
        ],
        [
          "Jul",
          88.95,
          153577
        ],
        [
          "Ago",
          91.21,
          147582
        ],
        [
          "Sep",
          92.88,
          178862
        ],
        [
          "Oct",
          93.61,
          144099
        ],
        [
          "Nov",
          88.7,
          36445
        ]
      ]
    },
    "fvPas": {
      "Último día operativo": [
        [
          "18 Nov",
          67.49,
          5253
        ],
        [
          "19 Nov",
          66.66,
          6614
        ],
        [
          "20 Nov",
          65.68,
          6288
        ],
        [
          "24 Nov",
          65.57,
          5585
        ],
        [
          "25 Nov",
          65.71,
          5748
        ],
        [
          "26 Nov",
          65.63,
          5126
        ],
        [
          "27 Nov",
          66.21,
          7221
        ],
        [
          "30 Nov",
          63.41,
          8073
        ],
        [
          "1 Dic",
          66.34,
          7347
        ],
        [
          "2 Dic",
          65.95,
          7204
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          59.98,
          100641
        ],
        [
          "Mar",
          56.44,
          196459
        ],
        [
          "Abr",
          53.21,
          209493
        ],
        [
          "May",
          54.89,
          198482
        ],
        [
          "Jun",
          53.8,
          231784
        ],
        [
          "Jul",
          54.64,
          153577
        ],
        [
          "Ago",
          55.8,
          147582
        ],
        [
          "Sep",
          56.18,
          178862
        ],
        [
          "Oct",
          61.3,
          144099
        ],
        [
          "Nov",
          63.94,
          36445
        ]
      ]
    },
    "slaExpreso": {
      "Último día operativo": [
        [
          "18 Nov",
          79.76,
          1225
        ],
        [
          "19 Nov",
          83.64,
          1595
        ],
        [
          "20 Nov",
          81.99,
          1177
        ],
        [
          "24 Nov",
          80.72,
          1022
        ],
        [
          "25 Nov",
          78.86,
          1140
        ],
        [
          "26 Nov",
          77.02,
          988
        ],
        [
          "27 Nov",
          84.39,
          1774
        ],
        [
          "30 Nov",
          79.24,
          1262
        ],
        [
          "1 Dic",
          75.21,
          1093
        ],
        [
          "2 Dic",
          73.69,
          1239
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          68.42,
          22762
        ],
        [
          "Feb",
          76.05,
          20709
        ],
        [
          "Mar",
          78.25,
          22013
        ],
        [
          "Abr",
          69.36,
          20097
        ],
        [
          "May",
          75.01,
          21991
        ],
        [
          "Jun",
          78.55,
          24223
        ],
        [
          "Jul",
          78.36,
          24184
        ],
        [
          "Ago",
          79.37,
          22767
        ],
        [
          "Sep",
          76.26,
          23169
        ],
        [
          "Oct",
          79.22,
          26351
        ],
        [
          "Nov",
          78.99,
          9242
        ]
      ]
    },
    "fvExpreso": {
      "Último día operativo": [
        [
          "18 Nov",
          81.16,
          1225
        ],
        [
          "19 Nov",
          83.59,
          1595
        ],
        [
          "20 Nov",
          80.34,
          1177
        ],
        [
          "24 Nov",
          83.68,
          1022
        ],
        [
          "25 Nov",
          84.69,
          1140
        ],
        [
          "26 Nov",
          84.76,
          988
        ],
        [
          "27 Nov",
          85.79,
          1774
        ],
        [
          "30 Nov",
          82.97,
          1262
        ],
        [
          "1 Dic",
          81.87,
          1093
        ],
        [
          "2 Dic",
          85.26,
          1239
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          82.25,
          16149
        ],
        [
          "Feb",
          82.81,
          14704
        ],
        [
          "Mar",
          81.31,
          15080
        ],
        [
          "Abr",
          81.63,
          13329
        ],
        [
          "May",
          82.33,
          14459
        ],
        [
          "Jun",
          84.92,
          16417
        ],
        [
          "Jul",
          85.36,
          16370
        ],
        [
          "Ago",
          85.79,
          15352
        ],
        [
          "Sep",
          88.54,
          15575
        ],
        [
          "Oct",
          89.09,
          17520
        ],
        [
          "Nov",
          87.25,
          5562
        ]
      ]
    }
  }
};