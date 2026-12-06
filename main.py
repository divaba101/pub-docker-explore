from flask import Flask, render_template, jsonify
import docker
from datetime import datetime
import os

app = Flask(__name__)
client = docker.from_env()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/containers')
def get_containers():
    containers = client.containers.list()
    container_data = []
    
    for container in containers:
        container_info = {
            'name': container.name,
            'status': container.status,
            'ports': container.ports,
            'created': datetime.fromtimestamp(container.attrs['Created']).strftime('%Y-%m-%d %H:%M:%S'),
            'volumes': container.attrs['Mounts']
        }
        container_data.append(container_info)
    
    return jsonify(container_data)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5101)