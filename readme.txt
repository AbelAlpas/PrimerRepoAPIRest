Instalamos todas las dependencias necesarias para construir nuestra API Rest
y tambien trabajaremos con TypeScript
    npm i typescript -g //Instalamos TypeScript de manera global en nuestro sistema 
    npm i ts-node -g //Instalamos para que nos ayude a transpilar el codigo para cuando trabajaremos con TypeScript de manera global igualmente
    npm i nodemon -g //Instalamos de manera global tambien para que nuestro backend se actualize en plena ejecucion
//Iniciando proyecto TypeScript
    tsc --init //Creamos el archivo tsconfig.json para decirle como se comportara TS en este proyecto
    npm init -y//Iniciamos Node esto creara el package.json para gestionar las dependencias de nuestro proyecto
//Dependencias
    npm i express//Instalamos express como libreria para poder construir nuestro server, endpoints, etc
    npm i cors //Para consumir desde distintos origenes
    npm i dotenv//Para variables de entorno
//Usamos mongoose Su propósito es añadir una capa de abstracción que permite definir estructuras de datos (esquemas),
//validar la información, y simplificar la realización de operaciones como la conexión a la base de datos,
//la creación, lectura, actualización y eliminación de datos
    npm i mongoose
    npm i express cors zod dotenv mongoose //Lo podemos hacer de la siguiente manera que es mas simplificada
//Ahora por ultimo instalamos los paquetes de tipado y ademas como dependencias de desarrollo /D
npm i @types/express @types/cors @types/dotenv @types/mongoose -D