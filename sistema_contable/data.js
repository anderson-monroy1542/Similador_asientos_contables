const catalogoCuentas = [
  {
    "codigo": "1101",
    "nombre": "EFECTIVO Y EQUIVALENTES DE EFECTIVO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110101",
    "nombre": "CAJA",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110102",
    "nombre": "BANCOS MONEDA NACIONAL",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110103",
    "nombre": "BANCOS MONEDA EXTRANJERA",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1102",
    "nombre": "CUENTAS Y DOCUMENTOS POR COBRAR",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110201",
    "nombre": "CUENTAS POR COBRAR CREDITOS OTORGADOS",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110202",
    "nombre": "OTRAS CUENTAS POR COBRAR",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110203",
    "nombre": "PRESTAMOS A FUNCIONARIOS Y EMPLEADOS",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110204",
    "nombre": "DOCUMENTOS POR COBRAR",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1103",
    "nombre": "ESTIMACION PARA CUENTAS INCOBRABLES (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110301",
    "nombre": "Estimacion para cuentas incobrables (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1104",
    "nombre": "INVERSIONES A CORTO PLAZO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110401",
    "nombre": "INVERSIONES EN BOLSA DE VALORES",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1105",
    "nombre": "INVENTARIOS",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110501",
    "nombre": "Bodega sucursal 01",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110502",
    "nombre": "Bodega sucursal 02",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110503",
    "nombre": "Bodega sucursal 03",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110504",
    "nombre": "Mercaderia en Transito",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110505",
    "nombre": "Estimacion por obsolescencia de inventarios (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1106",
    "nombre": "ACCIONISTAS",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110601",
    "nombre": "ACCIONISTA 01",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110602",
    "nombre": "ACCIONISTA 02",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110603",
    "nombre": "ACCIONISTA 03",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1107",
    "nombre": "GASTOS PAGADOS POR ANTICIPADO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110701",
    "nombre": "Seguros pagados por anticipado",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110702",
    "nombre": "Alquileres pagados por anticipado",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110703",
    "nombre": "Papeleria y utiles",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110704",
    "nombre": "Uniformes y equipo",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110705",
    "nombre": "Contratos por servicios",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110706",
    "nombre": "Otros gastos pagados por anticipado",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1108",
    "nombre": "PAGO A CUENTA - ISR",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110801",
    "nombre": "Pago a cuenta ISR",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1109",
    "nombre": "CREDITO FISCAL - IVA",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "110901",
    "nombre": "Compras Locales",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110902",
    "nombre": "Importaciones",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110903",
    "nombre": "Percepciones 1%",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110904",
    "nombre": "IVA pagado por anticipado 2%",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "110905",
    "nombre": "Retenciones 1%",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1201",
    "nombre": "PROPIEDADES, PLANTA Y EQUIPO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120101",
    "nombre": "Terrenos",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120102",
    "nombre": "Edificios",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120103",
    "nombre": "MOBILIARIO Y EQUIPO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120104",
    "nombre": "Herramientas y equipos",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120105",
    "nombre": "Instalaciones y mejoras",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120106",
    "nombre": "Equipo de transporte",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120107",
    "nombre": "CONSTRUCCIONES EN PROCESO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120108",
    "nombre": "DEPRECIACION ACUMULADA - PROPIEDADES, PLANTA Y EQUIPO (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1202",
    "nombre": "PROPIEDADES, PLANTA Y EQUIPO - EN ARRENDAMIENTO FINANCIERO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120201",
    "nombre": "Terrenos en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120202",
    "nombre": "Edificios en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120203",
    "nombre": "Mobiliario y equipo en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120204",
    "nombre": "Instalaciones y mejoras en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120205",
    "nombre": "Equipo de transporte en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120206",
    "nombre": "Otros equipos en arrendamiento financiero",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120207",
    "nombre": "DEPRECIACION ACUMULADA DE PPYE EN ARRENDAMIENTO FINANCIERO (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1203",
    "nombre": "PROPIEDADES DE INVERSION",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120301",
    "nombre": "Terrenos",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120302",
    "nombre": "Edificios",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120303",
    "nombre": "Otros",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1204",
    "nombre": "INTANGIBLES",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120401",
    "nombre": "Derecho de llave",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120402",
    "nombre": "Patentes y marcas",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120403",
    "nombre": "Franquicias",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120404",
    "nombre": "Licencias y concesiones",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120405",
    "nombre": "Programas y sistemas",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120406",
    "nombre": "Amortizacion acumulada de activos intangibles (CR)",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1205",
    "nombre": "CUENTAS POR COBRAR A LARGO PLAZO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120501",
    "nombre": "Clientes / Largo plazo",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120502",
    "nombre": "Otras cuentas por cobrar a largo plazo",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1206",
    "nombre": "INVERSIONES PERMANENTES",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120601",
    "nombre": "Acciones",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120602",
    "nombre": "Participaciones",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1207",
    "nombre": "DEPOSITOS EN GARANTIA",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120701",
    "nombre": "Fianzas",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120702",
    "nombre": "Cheque certificados",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120703",
    "nombre": "Depositos por bienes tomados en arrendamiento",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120704",
    "nombre": "Otras garantias",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1208",
    "nombre": "IMPUESTO SOBRE LA RENTA DIFERIDO - ACTIVO",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120801",
    "nombre": "Credito ISR anos anteriores",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "120802",
    "nombre": "Activo por Impuesto S/ Renta Diferido",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "1209",
    "nombre": "OTRAS CUENTAS DEUDORAS",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "120901",
    "nombre": "Otras cuentas deudoras a largo plazo",
    "grupo": "Activo",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "2101",
    "nombre": "PRESTAMOS A CORTO PLAZO Y SOBREGIROS",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210101",
    "nombre": "Sobregiros bancarios",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210102",
    "nombre": "Prestamos bancarios (porcion a corto plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210103",
    "nombre": "Prestamos personales (porcion a corto plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2102",
    "nombre": "CUENTAS COMERCIALES POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210201",
    "nombre": "PROVEEDORES POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210202",
    "nombre": "DOCUMENTOS POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2103",
    "nombre": "ACREEDORES VARIOS",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210301",
    "nombre": "Cuota patronal ISSS",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210302",
    "nombre": "Cuota patronal AFP",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210303",
    "nombre": "IVA por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210304",
    "nombre": "Pago a cuenta",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210305",
    "nombre": "Impuestos municipales",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210306",
    "nombre": "Otros impuestos por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210307",
    "nombre": "Intereses por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210308",
    "nombre": "Honorarios por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210309",
    "nombre": "Alquileres por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210310",
    "nombre": "Servicio telefonico por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210311",
    "nombre": "Anticipos de clientes",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210312",
    "nombre": "Provisiones de caja chica",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210313",
    "nombre": "Provisiones de arrendamiento",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210314",
    "nombre": "Otras cuentas por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2104",
    "nombre": "RETENCIONES POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210401",
    "nombre": "Cotizacion ISSS / Salud",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210402",
    "nombre": "COTIZACION A FONDOS DE PENSIONES",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210403",
    "nombre": "RETENCION DE IMPUESTO SOBRE LA RENTA",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2105",
    "nombre": "BENEFICIOS A EMPLEADOS POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210501",
    "nombre": "Sueldos por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210502",
    "nombre": "Comisiones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210503",
    "nombre": "Horas extras por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210504",
    "nombre": "Vacaciones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210505",
    "nombre": "Aguinaldos por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210506",
    "nombre": "Gratificaciones y bonificaciones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210507",
    "nombre": "Indemnizaciones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210508",
    "nombre": "Bonificaciones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210509",
    "nombre": "Otros beneficios a empleados por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2106",
    "nombre": "IMPUESTO SOBRE LA RENTA POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210601",
    "nombre": "Impuesto sobre la Renta Anual",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210602",
    "nombre": "Pago a cuenta",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2107",
    "nombre": "OBLIGACIONES POR ARRENDAMIENTO FINANCIERO",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210701",
    "nombre": "Arrendamientos por leasing (Porcion a corto plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2108",
    "nombre": "IVA - DEBITO FISCAL",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210801",
    "nombre": "IVA - DEBITO FISCAL",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2109",
    "nombre": "CUENTAS POR PAGAR COMPANIAS RELACIONADAS Y ACCIONISTAS",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "210901",
    "nombre": "ACCIONISTA 01",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "210902",
    "nombre": "ACCIONISTA 02",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2110",
    "nombre": "DIVIDENDOS POR PAGAR",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "211001",
    "nombre": "ACCIONISTA 01",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "211002",
    "nombre": "ACCIONISTA 02",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2201",
    "nombre": "PRESTAMOS POR PAGAR A LARGO PLAZO",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "220101",
    "nombre": "Prestamos bancarios (Porcion a largo plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "220102",
    "nombre": "Prestamos personales (Porcion a largo plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2202",
    "nombre": "OBLIGACIONES POR ARRENDAMIENTO FINANCIERO",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "220201",
    "nombre": "Arrendamientos por leasing (Porcion a largo plazo)",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2203",
    "nombre": "BENEFICIOS POR PAGAR A EMPLEADOS - LARGO PLAZO",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "220301",
    "nombre": "Indemnizaciones por pagar",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "220302",
    "nombre": "Otras prestaciones por pagar a largo plazo",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "2204",
    "nombre": "IMPUESTO SOBRE LA RENTA DIFERIDO - PASIVO",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "220401",
    "nombre": "Pasivo por Impuesto sobre la Renta diferido",
    "grupo": "Pasivo",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "3101",
    "nombre": "CAPITAL SOCIAL",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "310101",
    "nombre": "CAPITAL SOCIAL MINIMO",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "310102",
    "nombre": "CAPITAL SOCIAL VARIABLE",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "3102",
    "nombre": "RESERVA LEGAL",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "3103",
    "nombre": "SUPERAVIT POR REVALUACIONES",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "3201",
    "nombre": "UTILIDADES DE EJERCICIOS ANTERIORES",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "320101",
    "nombre": "UTILIDADES DE EJERCICIOS ANTERIORES",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "3202",
    "nombre": "UTILIDAD DEL PRESENTE EJERCICIO",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "320201",
    "nombre": "UTILIDAD DEL PRESENTE EJERCICIO",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "3203",
    "nombre": "DEFICIT DE EJERCICIOS ANTERIORES",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "320301",
    "nombre": "DEFICIT DE EJERCICIOS ANTERIORES",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "3204",
    "nombre": "DEFICIT DEL PRESENTE EJERCICIO",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "320401",
    "nombre": "Deficit del presente ejercicio",
    "grupo": "Patrimonio",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "4101",
    "nombre": "COSTO DE VENTAS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "410101",
    "nombre": "COSTO DE VENTA MERCADERIA ADQUIRIDA PARA LA VENTA SUCURSAL 01",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410102",
    "nombre": "COSTO DE VENTA MERCADERIA ADQUIRIDA PARA LA VENTA SUCURSAL 02",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410103",
    "nombre": "COSTO DE VENTA MERCADERIA ADQUIRIDA PARA LA VENTA SUCURSAL 03",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4102",
    "nombre": "GASTOS ADMINISTRATIVOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "410201",
    "nombre": "GASTOS DE PERSONAL",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410202",
    "nombre": "GASTOS DE MANTENIMIENTO",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410203",
    "nombre": "GASTOS POR SERVICIOS PUBLICOS Y PRIVADOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410204",
    "nombre": "HONORARIOS PROFESIONALES",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410205",
    "nombre": "GASTOS POR DEPRECIACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410206",
    "nombre": "GASTOS POR AMORTIZACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410207",
    "nombre": "GASTOS POR SEGUROS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410208",
    "nombre": "GASTOS POR IMPUESTOS, TASAS MUNICIPALES Y OTRAS CONTRIBUCIONES",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410209",
    "nombre": "GASTOS A CLIENTES Y EMPLEADOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "41021",
    "nombre": "GASTOS DE VIATICOS, VIAJES Y DE REPRESENTACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 5
  },
  {
    "codigo": "4103",
    "nombre": "GASTOS DE VENTA",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "410301",
    "nombre": "GASTOS DE PERSONAL",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410302",
    "nombre": "GASTOS DE MANTENIMIENTO",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410303",
    "nombre": "GASTOS POR SERVICIOS PUBLICOS Y PRIVADOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410304",
    "nombre": "HONORARIOS PROFESIONALES",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410305",
    "nombre": "GASTOS POR DEPRECIACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410306",
    "nombre": "GASTOS POR AMORTIZACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410307",
    "nombre": "GASTOS POR SEGUROS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410308",
    "nombre": "GASTOS POR IMPUESTOS, TASAS MUNICIPALES Y OTRAS CONTRIBUCIONES",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "410309",
    "nombre": "ATENCION A EMPLEADOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "41031",
    "nombre": "GASTOS DE VIATICOS, VIAJES Y DE REPRESENTACION",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 5
  },
  {
    "codigo": "4201",
    "nombre": "GASTOS FINANCIEROS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420101",
    "nombre": "Intereses sobre prestamos",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "420102",
    "nombre": "Comisiones",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "420103",
    "nombre": "Seguros",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "420104",
    "nombre": "Impuesto a las Operaciones Financieras",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4202",
    "nombre": "PERDIDA EN VENTA O RETIRO DE ACTIVOS FIJOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420201",
    "nombre": "Perdida en venta o retiro de activos fijos",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4203",
    "nombre": "GASTOS POR DETERIORO EN EL VALOR DE ACTIVOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420301",
    "nombre": "Gastos por deterioro en el valor de activos",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4204",
    "nombre": "PERDIDAS POR SINIESTROS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420401",
    "nombre": "Perdidas por siniestros",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4205",
    "nombre": "GASTOS DE EJERCICIOS ANTERIORES",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420501",
    "nombre": "Gastos de ejercicios anteriores",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "4206",
    "nombre": "OTROS GASTOS",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 4
  },
  {
    "codigo": "420601",
    "nombre": "Otros Gastos no Clasificados",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 6
  },
  {
    "codigo": "5101",
    "nombre": "INGRESOS OPERACIONALES",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "510101",
    "nombre": "VENTAS LOCALES SALA DE VENTAS 01",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "510102",
    "nombre": "VENTAS LOCALES SALA DE VENTAS 02",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "510103",
    "nombre": "VENTAS LOCALES SALA DE VENTAS 03",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "510104",
    "nombre": "REBAJAS Y DEVOLUCIONES SOBRE VENTAS",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "5201",
    "nombre": "PRODUCTOS FINANCIEROS",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "520101",
    "nombre": "Intereses bancarios",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "520102",
    "nombre": "Intereses sobre inversiones exentas de impuestos",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "520103",
    "nombre": "Otros Intereses",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "5202",
    "nombre": "GANANCIA EN VENTA DE ACTIVOS FIJOS",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "520201",
    "nombre": "Ganancia en venta de activos fijos",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "5203",
    "nombre": "INDEMNIZACIONES POR SINIESTROS",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "520301",
    "nombre": "Indemnizaciones por siniestros",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "5204",
    "nombre": "OTROS PRODUCTOS",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 4
  },
  {
    "codigo": "520401",
    "nombre": "Diferencia en cambio de moneda extranjera",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "520402",
    "nombre": "Comisiones",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  },
  {
    "codigo": "520403",
    "nombre": "Otros productos",
    "grupo": "Ingreso",
    "naturaleza": "Acreedora",
    "nivel": 6
  }
  ,{
    "codigo": "41021009",
    "nombre": "Alquileres (Gasto de Alquiler)",
    "grupo": "Gasto",
    "naturaleza": "Deudora",
    "nivel": 8
  }
];
const nombreAlumno = "Anderson Monroy";


//Ejercicios
//solo guardo el codigo para ser mas eficiente, la variacion y grupos los calculo en app.js con
//el catalogo en grupo y naturaleza

const catalogoEjercicios = [
  {
    id: 1,
    secuencia: 1,
    enunciado: "El duenio aporta $20,000 en efectivo como capital inicial del negocio.",
    partida: { codigo: "110101", movimiento: "Cargo" },
    contrapartida: { codigo: "3101", movimiento: "Abono" }
  },
  {
    id: 2,
    secuencia: 2,
    enunciado: "Se compra mobiliario y equipo de oficina por $2,500 al contado.",
    partida: { codigo: "120103", movimiento: "Cargo" },
    contrapartida: { codigo: "110101", movimiento: "Abono" }
  },
  {
    id: 3,
    secuencia: 3,
    enunciado: "Se compra mercaderia al credito por $3,000.",
    partida: { codigo: "1105", movimiento: "Cargo" },
    contrapartida: { codigo: "210201", movimiento: "Abono" }
  },
  {
    id: 4,
    secuencia: 4,
    enunciado: "Se venden mercaderias al contado por $1,800 a un consumidor final.",
    partida: { codigo: "110101", movimiento: "Cargo" },
    contrapartida: { codigo: "510101", movimiento: "Abono" }
  },
  {
    id: 5,
    secuencia: 5,
    enunciado: "Se paga la renta del local por $800 en efectivo.",
    partida: { codigo: "41021009", movimiento: "Cargo" },
    contrapartida: { codigo: "110101", movimiento: "Abono" }
  },
  {
    id: 6,
    secuencia: 6,
    enunciado: "Se paga $1,500 a Proveedores mediante transferencia bancaria.",
    partida: { codigo: "210201", movimiento: "Cargo" },
    contrapartida: { codigo: "110102", movimiento: "Abono" }
  },
  {
    id: 7,
    secuencia: 7,
    enunciado: "Se pagan salarios del personal por $1,200 en efectivo.",
    partida: { codigo: "410201", movimiento: "Cargo" },
    contrapartida: { codigo: "110101", movimiento: "Abono" }
  },
  {
    id: 8,
    secuencia: 8,
    enunciado: "El duenio deposita $2,000 en efectivo a la cuenta bancaria del negocio.",
    partida: { codigo: "110102", movimiento: "Cargo" },
    contrapartida: { codigo: "110101", movimiento: "Abono" }
  }
];