import React from 'react';
import { PluginSlot } from '@openedx/frontend-plugin-framework';
import { Hyperlink, Image } from '@openedx/paragon';

const StudioFooterLogoSlot = () => (
  <PluginSlot id="org.openedx.frontend.layout.studio_footer_logo.v1" idAliases={['studio_footer_logo_slot']}>
    <Hyperlink destination="https://openedx.org" className="float-right">
      <Image
        width="120px"
        alt="Powered by IIT Guwahati"
        src="https://learn.iitglms.online/static/indigo/images/logo.4fee62dd1684.png"
      />
    </Hyperlink>
  </PluginSlot>
);

export default StudioFooterLogoSlot;
