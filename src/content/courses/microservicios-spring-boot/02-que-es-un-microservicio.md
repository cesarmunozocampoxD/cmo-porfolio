---
title: ¿Qué es un microservicio?
module: Fundamentos
duration: 15 min
draft: true
---

Un microservicio es una aplicación pequeña y **autónoma** que implementa una capacidad de negocio concreta, se despliega de forma independiente y se comunica con otros servicios mediante la red.

## Las tres preguntas clave

- **¿Puedo desplegarlo sin coordinarme con otro equipo?** Si la respuesta es no, no es independiente.
- **¿Es dueño de sus datos?** Compartir base de datos acopla servicios.
- **¿Tiene una responsabilidad clara?** Debe poder describirse en una frase.

## Cuándo no usarlos

Si tu equipo es pequeño y el dominio aún no está claro, un monolito modular suele ser la mejor opción. Los microservicios resuelven problemas de escala organizacional, no solo técnica.
