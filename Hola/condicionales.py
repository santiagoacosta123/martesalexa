#condicional multiple, operadores logicos
genero_pelicula: str = input("ingrese el genero: ").lower()

if genero_pelicula == "terror": 
    print("si te da miedo, vaya a ver muñequitos")
elif genero_pelicula== "comedia":
    print("la invito a comer hamburguesas")
elif genero_pelicula == "accion":
    print("vaya a verla con alguien")
else:#respuesta por defecto
    print("vaya a ver una pelicula de su agrado")