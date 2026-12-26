const mapCardElements = document.querySelectorAll('.map-card');

mapCardElements.forEach((mapCard) => {
        const imgSrc = mapCard.dataset.image;
        const title = mapCard.dataset.title;
        const version = mapCard.dataset.version;
        const color = mapCard.dataset.color;
        const version2 = mapCard.dataset.version2;
        const version2Color = mapCard.dataset.version2Color;
        const intro = mapCard.dataset.introduction;

        // img
        const image = document.createElement('img');
        image.src = imgSrc;
        image.alt = title;
        mapCard.appendChild(image);

        // map-description
        const mapDescription = document.createElement('div');
        mapDescription.classList.add('map-description');

        // header
        const mapDescriptionHeader = document.createElement('div');
        mapDescriptionHeader.classList.add('map-description-header');

        const mapTitle = document.createElement('h3');
        mapTitle.textContent = title;

        // version-tag-group
        const versionTagGroup = document.createElement('div');
        versionTagGroup.classList.add('version-tag-group');

        if (version){
            const versionTag = document.createElement('div');
            versionTag.classList.add('version-tag');

            const dot = document.createElement('span');
            dot.style.backgroundColor = color;
            dot.style.width = '10px';
            dot.style.height = '10px';
            dot.style.display = 'inline-block';

            const versionText = document.createElement('h2');
            versionText.style.fontSize = '14px';
            versionText.style.fontWeight = '400';
            versionText.textContent = version;

            versionTag.append(dot, versionText);
            versionTagGroup.appendChild(versionTag);
        }

        if (version2) {
            const versionTag2 = document.createElement('div');
            versionTag2.classList.add('version-tag');

            const dot2 = document.createElement('span');
            dot2.style.backgroundColor = version2Color;
            dot2.style.width = '10px';
            dot2.style.height = '10px';
            dot2.style.display = 'inline-block';

            const versionText2 = document.createElement('h2');
            versionText2.style.fontSize = '14px';
            versionText2.style.fontWeight = '400';
            versionText2.textContent = version2;

            versionTag2.append(dot2, versionText2);
            versionTagGroup.appendChild(versionTag2);
        }

        mapDescriptionHeader.append(mapTitle, versionTagGroup);

        const mapIntroduction = document.createElement('p');
        mapIntroduction.textContent = intro;

        mapDescription.append(mapDescriptionHeader, mapIntroduction);
        mapCard.appendChild(mapDescription);
    }
);