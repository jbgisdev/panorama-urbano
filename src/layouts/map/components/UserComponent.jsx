import useAuthStore from "../../../global/store/authStore";

export const UserComponent = () => {
  const user = useAuthStore((state) => state.user);

  return user ? (
    <>
      <div style={{ display: "flex", gap: "1em" , height: '41.5px'}}>
        {/* <calcite-button
          id="popover-button"
          style={{ maxHeight: "4em" }}
          appearance="outline-fill"
          kind="neutral"
          scale="l"
        >
          <calcite-icon icon="app-launcher" />
        </calcite-button>

        <calcite-popover
          heading="Opciones"
          label="Opciones de usuario"
          reference-element="popover-button"
          placement="bottom-end"
          closable
          scale="l"
        > */}

        {/*  </calcite-popover> */}

        <calcite-block
          overlay-positioning="fixed"
          
          class='user-block'
          heading={`${user.nombre} ${user.apellidos} (${user.usuario})`}
          //description={}
          icon-start="user"
          style={{ maxHeight: "4em" }}
        >
          {/*  <calcite-notice open>
            <div slot="message">
              <calcite-button
                appearance="outline-fill"
                icon-start="sign-out"
                kind="brand"
              >
                Cerrar sesión
              </calcite-button>
            </div>
          </calcite-notice> */}
        </calcite-block>
      </div>
    </>
  ) : null;
};
