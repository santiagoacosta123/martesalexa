print("Datos")

nombre = input("Nombre: ")
nota = float(input("Nota: "))
faltas = int(input("Faltas: "))
proyecto = input("Proyecto (Si/No): ")

if nota < 0 or nota > 100:
    print("Nota invalida")

else:
    # Clasificación
    if nota >= 90:
        clas = "Excelente"
    elif nota >= 80:
        clas = "Muy bueno"
    elif nota >= 70:
        clas = "Bueno"
    elif nota >= 60:
        clas = "Regular"
    else:
        clas = "Reprobado"

    # Resultado
    resultado = "No paso"

    if nota >= 70:
        if faltas <= 3:
            if proyecto == "Si":
                resultado = "Paso"

    if faltas > 5:
        resultado = "No paso"

    if nota == 100 and faltas == 0:
        resultado = resultado + " - Excelente"

    print("Resultado")
    print(nombre)
    print(clas)
    print(resultado)