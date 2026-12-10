---
title: Tu primer endpoint REST
module: APIs REST
duration: 25 min
draft: true
---

Vamos a crear un servicio de pedidos con un endpoint que devuelve un pedido por su identificador.

## Crear el proyecto

Genera el proyecto desde [start.spring.io](https://start.spring.io) con las dependencias **Spring Web** y **Validation**.

## El controlador

```java
@RestController
@RequestMapping("/api/v1/orders")
class OrderController {

    private final OrderService orders;

    OrderController(OrderService orders) {
        this.orders = orders;
    }

    @GetMapping("/{id}")
    ResponseEntity<OrderResponse> findById(@PathVariable UUID id) {
        return orders.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}
```

## Probarlo

```bash
./mvnw spring-boot:run
curl http://localhost:8080/api/v1/orders/3f1c...
```

En la siguiente lección añadiremos validación y un manejo de errores consistente.
