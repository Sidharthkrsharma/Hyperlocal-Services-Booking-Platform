import {
    MapContainer,
    Marker,
    Popup,
    TileLayer,
} from "react-leaflet";

const ProviderMap = ({
  providers,
}) => {
  return (
    <div className="mt-12 rounded-3xl overflow-hidden">
      <MapContainer
        center={[
          12.9716,
          77.5946,
        ]}

        zoom={12}

        style={{
          height: "500px",
          width: "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {providers.map(
          (
            provider
          ) => (
            <Marker
              key={
                provider._id
              }

              position={[
                provider.location
                  ?.coordinates[1] ||
                  12.9716,

                provider.location
                  ?.coordinates[0] ||
                  77.5946,
              ]}
            >
              <Popup>
                {
                  provider.user
                    ?.name
                }
              </Popup>
            </Marker>
          )
        )}
      </MapContainer>
    </div>
  );
};

export default ProviderMap;