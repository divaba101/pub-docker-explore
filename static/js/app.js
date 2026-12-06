document.addEventListener('DOMContentLoaded', function() {
    fetch('/api/containers')
        .then(response => response.json())
        .then(data => {
            const containersList = document.getElementById('containers-list');
            
            data.forEach(container => {
                const containerItem = document.createElement('div');
                containerItem.className = 'container-item';
                
                const containerInfo = document.createElement('div');
                containerInfo.className = 'container-info';
                
                const containerName = document.createElement('div');
                containerName.className = 'container-name';
                containerName.textContent = container.name;
                
                const containerStatus = document.createElement('div');
                containerStatus.className = `container-status ${container.status}`;
                containerStatus.textContent = container.status.charAt(0).toUpperCase() + container.status.slice(1);
                
                containerInfo.appendChild(containerName);
                containerInfo.appendChild(containerStatus);
                
                const containerPorts = document.createElement('div');
                containerPorts.className = 'container-ports';
                containerPorts.textContent = `Ports exposés: ${JSON.stringify(container.ports)}`;
                
                const containerCreated = document.createElement('div');
                containerCreated.className = 'container-created';
                containerCreated.textContent = `Date de création: ${container.created}`;
                
                const containerVolumes = document.createElement('div');
                containerVolumes.className = 'container-volumes';
                containerVolumes.innerHTML = '<strong>Volumes:</strong>';
                
                container.attrs.Mounts.forEach(volume => {
                    const volumeInfo = document.createElement('div');
                    volumeInfo.className = 'volume';
                    volumeInfo.textContent = `${volume.Source} -> ${volume.Destination}`;
                    containerVolumes.appendChild(volumeInfo);
                });
                
                containerItem.appendChild(containerInfo);
                containerItem.appendChild(containerPorts);
                containerItem.appendChild(containerCreated);
                containerItem.appendChild(containerVolumes);
                
                containersList.appendChild(containerItem);
            });
        })
        .catch(error => {
            console.error('Error:', error);
        });
});