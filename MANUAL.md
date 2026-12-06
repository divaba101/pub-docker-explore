# Manuel d'utilisation de l'interface web du Hub Docker

## Introduction

Cette interface web permet de visualiser et gérer les conteneurs Docker en cours d'exécution sur votre machine. L'interface est accessible via un navigateur web et affiche des informations détaillées sur chaque conteneur.

## Installation

### Prérequis

- Python 3.6 ou supérieur
- Docker installé et démarré sur votre machine
- Bibliothèques Python : `flask`, `docker`

### Installation des dépendances

```bash
pip install flask docker
```

## Lancement de l'interface

### Étape 1 : Démarrer l'application

```bash
python main.py
```

L'application démarrera sur le port 5101.

### Étape 2 : Accéder à l'interface

Ouvrez votre navigateur web et rendez-vous à l'adresse :

```
http://localhost:5101
```

## Interface utilisateur

### Vue principale

La page d'accueil affiche la liste de tous les conteneurs Docker en cours d'exécution avec les informations suivantes :

- **Nom du conteneur**
- **État (status)**
- **Ports exposés**
- **Date de création**
- **Favicon** (si disponible, sinon une icône par défaut)
- **Description des volumes**

### Fonctionnalités

#### Vue des conteneurs

L'interface affiche automatiquement tous les conteneurs en cours d'exécution. Les données sont mises à jour en temps réel via une API REST.

#### Informations détaillées

Pour chaque conteneur, vous pouvez voir :

- **Nom** : Identifiant unique du conteneur
- **État** : Statut actuel (running, stopped, etc.)
- **Ports** : Ports exposés et mappés
- **Date de création** : Timestamp de création du conteneur
- **Volumes** : Informations sur les volumes montés

## Configuration

### Port d'écoute

Le port utilisé par défaut est le 5101. Pour modifier ce port, éditez la ligne suivante dans `main.py` :

```python
app.run(host='0.0.0.0', port=5101)
```

### Personnalisation

Vous pouvez personnaliser l'apparence de l'interface en modifiant les fichiers CSS dans le dossier `static/css/`.

## Dépannage

### Problème de connexion à Docker

Si l'application ne parvient pas à se connecter à Docker, vérifiez que :

1. Docker est installé et démarré
2. Vous avez les permissions nécessaires pour accéder à l'API Docker
3. Le socket Docker est accessible

### Problème de port

Si le port 5101 est déjà utilisé, modifiez-le dans le fichier `main.py` ou utilisez un autre port disponible.

## Architecture technique

### Backend

- **Framework** : Flask
- **API** : Point de terminaison `/api/containers` renvoyant les données des conteneurs au format JSON
- **Bibliothèque Docker** : `docker-py` pour l'interaction avec l'API Docker

### Frontend

- **HTML** : Structure de la page
- **CSS** : Styles et mise en page
- **JavaScript** : Récupération des données via l'API et affichage dynamique

## Sécurité

Cette interface est conçue pour un usage local. Si vous exposez cette application sur un réseau, assurez-vous de mettre en place les mesures de sécurité appropriées.

## Licence

Ce projet est fourni tel quel, sans garantie d'aucune sorte.

---

**Note** : Pour toute question ou problème, veuillez consulter la documentation de Docker et de Flask.