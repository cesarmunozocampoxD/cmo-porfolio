---
title: 5 errores comunes al empezar con microservicios
date: 2026-12-02
description: Lecciones aprendidas al diseñar y operar microservicios con Spring Boot en la nube, y cómo evitarlas desde el primer día.
tags: [java, spring-boot, arquitectura]
draft: true
---

Los microservicios prometen independencia, escalabilidad y equipos autónomos. Pero cuando se adoptan sin cuidado, terminan siendo un **monolito distribuido**: todo lo malo de un monolito, más la latencia de la red.

Estos son cinco errores que he visto repetirse.

## 1. Dividir por capas técnicas en lugar de por dominio

Crear un `usuarios-service`, un `validaciones-service` y un `persistencia-service` suena ordenado, pero obliga a que cada cambio de negocio toque tres despliegues. Divide por **capacidades de negocio**: pedidos, pagos, inventario.

## 2. Compartir la base de datos

Si dos servicios escriben en las mismas tablas, no son independientes. Cada servicio debe ser dueño de sus datos y exponerlos mediante su API o mediante eventos.

## 3. Ignorar los timeouts

Una llamada HTTP sin timeout es una bomba de tiempo. En Spring Boot configura siempre tiempos de conexión y lectura:

```java
@Bean
RestClient restClient(RestClient.Builder builder) {
    var factory = new SimpleClientHttpRequestFactory();
    factory.setConnectTimeout(Duration.ofSeconds(2));
    factory.setReadTimeout(Duration.ofSeconds(5));
    return builder.requestFactory(factory).build();
}
```

## 4. No tener observabilidad desde el inicio

Logs estructurados, métricas y trazas distribuidas no son un lujo: sin ellos, depurar un error que cruza cinco servicios es adivinar.

## 5. Empezar con microservicios

A veces la mejor decisión es un **monolito modular** bien diseñado, que puedas separar cuando el dominio y el equipo lo justifiquen.

---

¿Te ha pasado alguno de estos? [Cuéntame](/contacto) tu experiencia.
