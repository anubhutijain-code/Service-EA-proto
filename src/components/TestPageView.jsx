import { useState } from 'react';
import { PrimaryButton } from 'asana/web/ui/buttons/primary_button';
import { SecondaryButton } from 'asana/web/ui/buttons/secondary_button';
import { Modal } from 'asana/web/ui/modal/modal_core/modal';
import { ModalContent } from 'asana/web/ui/modal/modal_core/modal_content';
import { ModalFooter } from 'asana/web/ui/modal/modal_core/modal_footer';
import { HStack } from 'asana/web/ui/stack/h_stack';
import { VStack } from 'asana/web/ui/stack/v_stack';
import { PageHeader } from 'asana/web/ui/page_headers/container/page_header';
import { PageHeaderNonEditableTitle } from 'asana/web/ui/page_headers/title/page_header_non_editable_title';
import { SubtleIconButton } from 'asana/web/ui/buttons/icon_buttons/subtle_icon_button';
import { MoreMiniIcon } from 'asana/web/ui/icons/more_mini_icon';
import { MenuAnchor } from 'asana/web/ui/menus/util/menu_anchor';
import { Menu } from 'asana/web/ui/menus/menu/menu';
import { MenuItem } from 'asana/web/ui/menus/menu_item/menu_item';
import { TabState } from 'asana/web/ui/tabs/state/tab_state';
import { TabList } from 'asana/web/ui/tabs/tab_list';
import { Tab } from 'asana/web/ui/tabs/tab';
import { TabPanel } from 'asana/web/ui/tabs/tab_panel';
import { useServices } from '../contexts/ServicesContext';
import './_test_page_view.scss';

export default function TestPageView() {
  const services = useServices();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <TabState services={services}>
        {state => (
          <VStack>
            <PageHeader
              services={services}
              title={<PageHeaderNonEditableTitle title="Test page" services={services} />}
              actionsButtons={
                <MenuAnchor
                  services={services}
                  renderButton={buttonProps => (
                    <SubtleIconButton
                      {...buttonProps}
                      services={services}
                      icon={<MoreMiniIcon />}
                      aria-label="More actions"
                    />
                  )}
                  renderMenu={menuProps => (
                    <Menu onHide={menuProps.onHide} services={services}>
                      <MenuItem services={services} onItemSelect={() => {}} parentFileName="TestPageView.jsx">Option A</MenuItem>
                      <MenuItem services={services} onItemSelect={() => {}} parentFileName="TestPageView.jsx">Option B</MenuItem>
                      <MenuItem services={services} onItemSelect={() => {}} parentFileName="TestPageView.jsx">Option C</MenuItem>
                    </Menu>
                  )}
                />
              }
              navigation={
                <TabList state={state} aria-label="Test page tabs">
                  <Tab state={state} label="Buttons" />
                  <Tab state={state} label="Tab two" />
                  <Tab state={state} label="Tab three" />
                </TabList>
              }
            />
            <div className="TestPageView-content">
              <TabPanel state={state}>
                <HStack gap="spacing-8">
                  <PrimaryButton services={services}>Primary button</PrimaryButton>
                  <SecondaryButton services={services} onClick={() => setModalOpen(true)}>
                    Secondary button
                  </SecondaryButton>
                </HStack>
              </TabPanel>
              <TabPanel state={state}>
                Tab two content
              </TabPanel>
              <TabPanel state={state}>
                Tab three content
              </TabPanel>
            </div>
          </VStack>
        )}
      </TabState>
      {modalOpen && (
        <Modal
          headingText="Example modal"
          isLoading={false}
          onDismiss={() => setModalOpen(false)}
          services={services}
          size="small"
        >
          <ModalContent size="small" services={services}>
            Modal content goes here.
          </ModalContent>
          <ModalFooter
            primaryButton={<PrimaryButton services={services} onClick={() => setModalOpen(false)}>Confirm</PrimaryButton>}
            secondaryButton={<SecondaryButton services={services} onClick={() => setModalOpen(false)}>Cancel</SecondaryButton>}
            isLoading={false}
            size="small"
            services={services}
          />
        </Modal>
      )}
    </>
  );
}
