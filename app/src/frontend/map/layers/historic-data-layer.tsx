import * as React from 'react';
import { TileLayer } from 'react-leaflet';
import { LayerEnablementState } from '../../config/map-config';
import { BuildingBaseLayerAllZoom } from './building-base-layer-all-zoom';
import { useDisplayPreferences } from '../../displayPreferences-context';

export function HistoricDataLayer({revisionId}: {revisionId: string}) {
    const { historicData } = useDisplayPreferences();
    if(historicData == "enabled") {
        return <><TileLayer
            url="https://kosm.geoinformation.htw-dresden.de/geoserver/gwc/service/wmts/rest/mbl:meilenblatt/mbl:meilenblatt/WebMercatorQuad/{z}/{y}/{x}?format=image/png"
            maxNativeZoom={17}
            attribution='&copy; Kartendienst Meilenblätter Sachsen, Berliner Exemplar (HTW Dresden) <a href="https://geoinformatik.htw-dresden.de/geoportal/karten-und-downloaddienste/">Berliner Meilenblätter Sachsen</a>'
        /><BuildingBaseLayerAllZoom theme="night_outlines" /></>
	} else {
        return null;
    }
}

