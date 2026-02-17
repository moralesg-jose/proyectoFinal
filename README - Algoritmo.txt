Algoritmo de Cotización Automatizada TK-U

Fase 1: Validación de Entrada (El "Filtro")

    Inicio del proceso.

    Solicitar la edad del asegurado.

    Evaluar: ¿Es la edad mayor o igual a 18?

        No: Mostrar mensaje de error ("No cumple con la mayoría de edad") y Finalizar.

        Sí: Continuar al siguiente paso.

Fase 2: Inicialización de Valores

    Asignar el valor constante al Precio_Base (Q.2,000.00).

    Crear una variable acumuladora llamada Recargo_Total e iniciarla en 0.

Fase 3: Evaluación del Asegurado (Titular)

    Calcular el recargo por la edad del titular:

        Si tiene entre 18 y 24 años → Recargo_Total + (10% de Precio_Base).

        Si tiene entre 25 y 49 años → Recargo_Total + (20% de Precio_Base).

        Si tiene 50 años o más → Recargo_Total + (30% de Precio_Base).

Fase 4: Evaluación del Entorno Familiar (Cónyuge)

    Preguntar: ¿El asegurado está casado?

        Si la respuesta es "Sí": * Pedir la edad del cónyuge.

            Aplicar la misma lógica de rangos (10%, 20% o 30%) sobre el Precio_Base y sumarlo al Recargo_Total.

        Si la respuesta es "No": Saltar al siguiente paso.

Fase 5: Evaluación de Carga Familiar (Hijos)

    Preguntar: ¿Tiene hijos?

        Si la respuesta es "Sí":

            Pedir la cantidad de hijos.

            Multiplicar (Cantidad de hijos * 20% del Precio_Base).

            Sumar el resultado al Recargo_Total.

        Si la respuesta es "No": Saltar al siguiente paso.

Fase 6: Cálculo Final y Salida

    Calcular Precio_Final = Precio_Base + Recargo_Total.

    Mostrar el desglose de los cargos y el monto total a pagar al cliente.

    Fin del proceso.