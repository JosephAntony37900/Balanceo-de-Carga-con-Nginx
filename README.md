# Balanceo de Carga con Nginx, Node.js y Frontend Independiente

Este proyecto implementa una arquitectura completa de balanceo de carga utilizando **Nginx** como *proxy inverso*, dos servidores **backend en Node.js**, y un **frontend independiente** servido con Express.  
Incluye además configuración de **SSL/TLS con Certbot**, automatización con **systemd**, y una versión completamente funcional desplegada en **AWS EC2**.

---

## Arquitectura General

```
Cliente → Frontend (HTTP/3000) → Balanceador Nginx (80/443)
                                         ↓
                                ┌─────────────────────┐
                                │   Round Robin LB    │
                                └─────────────────────┘
                                    ↓              ↓
                    Backend 1 (Node.js/8080)   Backend 2 (Node.js/8081)
```

Esta arquitectura permite:

- Distribución equitativa del tráfico
- Aislamiento automático en caso de fallos (health-checks pasivos)
- Escalabilidad horizontal
- Frontend separado con soporte CORS
- Comunicación segura mediante HTTPS

---

## Tecnologías Utilizadas

- **Nginx** como balanceador de carga
- **Node.js + Express** (backends)
- **Express Static Server** (frontend)
- **Certbot + Let's Encrypt** para HTTPS
- **AWS EC2** (4 instancias)
- **Systemd** para automatización de servicios
- **ApacheBench (ab)** para pruebas de carga

---

## Estructura del Repositorio

```
Balanceo-de-Carga-con-Nginx/
│
├── backend1/
│   ├── backend.js
│   └── backend1.service
│
├── backend2/
│   ├── backend.js
│   └── backend2.service
│
├── balanceador-nginx/
│   ├── nginx.conf
│   └── default
│
├── frontend/
│   ├── server.js
│   └── public/
│       ├── index.html
│       └── app.js
│
└── README.md
```

---

## Instalación y Ejecución

### 1. Instalar dependencias en backends y frontend

```bash
cd backend1 && npm install
cd ../backend2 && npm install
cd ../frontend && npm install
```

### 2. Ejecutar cada servicio de forma manual (solo para pruebas)

```bash
node backend1/backend.js
node backend2/backend.js
node frontend/server.js
```

Para producción, usar systemd (incluido en cada carpeta).

---

## Configuración del Balanceador Nginx

En la carpeta `balanceador-nginx/` está el archivo:

**default** (sitio activo que contiene):

- Upstream
- Configuración CORS
- Proxy inverso
- Redirección HTTP → HTTPS
- Configuración SSL generada por Certbot

Para activar:

```bash
sudo cp balanceador-nginx/default /etc/nginx/sites-available/default
sudo nginx -t
sudo systemctl restart nginx
```

---

## Implementación SSL/TLS con Certbot

El proyecto incluye soporte para HTTPS utilizando:

```bash
sudo certbot --nginx -d dominio.com -d www.dominio.com
```

Certbot modifica el archivo del sitio para:

- Redirigir HTTP → HTTPS
- Incluir certificados
- Registrar tareas de renovación automática cada 90 días

---

## Pruebas de Carga (ApacheBench)

Ejemplos usados:

```bash
ab -n 200 -c 10 http://localhost/
ab -n 500 -c 50 http://localhost/
ab -n 5000 -c 500 http://localhost/
```

Los resultados mostraron:

- Balanceo estable bajo alta concurrencia
- Distribución correcta en round-robin
- Sin pérdida de peticiones
- Uso moderado de CPU/RAM

---

## Automatización con Systemd

Cada backend y el frontend incluyen un archivo:

```
backend1.service
backend2.service
frontend.service
```

Que se instala con:

```bash
sudo cp backend1/backend1.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable backend1
sudo systemctl start backend1
```

---

## Despliegue en AWS

Se usaron 4 instancias EC2:

| Servidor     | Rol       | Puerto  | Tecnología |
|--------------|-----------|---------|------------|
| Balanceador  | Nginx     | 80/443  | Ubuntu     |
| Backend 1    | Node.js   | 8080    | Ubuntu     |
| Backend 2    | Node.js   | 8081    | Ubuntu     |
| Frontend     | Express   | 3000    | Ubuntu     |

Security Groups configurados correctamente basados en IP privada para comunicación interna.

---

## Funcionalidades Principales

- Balanceo de carga totalmente operativo
- Detección automática de fallos
- Frontend separado del backend
- Comunicación segura con HTTPS
- Arquitectura escalable
- Servicios persistentes con systemd

---

## Autor

**José Antonio Pinto Aguilar**  
Proyecto para la asignatura Sistemas Operativos — Universidad Politécnica de Chiapas  
2025

---

## Licencia

MIT License — libre uso académico y profesional.