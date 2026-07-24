import { Medal } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { CopyAccount } from "../CopyAccount/CopyAccount";
import "./styles.less";
import { IHeaderSliderProfile } from "./types";
export * from "./types";

export function HeaderSliderProfile({
  loading = false,
  planLabel,
  dataComponent = "HeaderSliderProfile",
  profileDescription,
  profileName,
  className,
  profileTypeText,
  profileInfoBank,
  profileInfoBankTitle,
  profileInfoAgency,
  profileInfoAgencyTitle,
  profileInfoAccount,
  profileInfoAccountTitle,
  profileInfoClient,
  profileInfoClientTitle,
}: IHeaderSliderProfile) {
  const inspectClassName = classNames(
    "HeaderSliderProfile-Phoenix",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box data-component={dataComponent} className={inspectClassName}>
            <Skeleton className="ds-Header-Slider-Profile" />
          </Box>
        );
      }
      return (
        <>
          <Box data-component={dataComponent} className={inspectClassName}>
            <Box>
              <Text className="profile-name">{profileName}</Text>
              <Text className="profile-description">{profileDescription}</Text>
              <Text className="profile-label">{planLabel}</Text>
            </Box>
            <Box className="profile-type">
              <Medal.Web width={18} height={24} fill={"#00cc00"} />
              <Text className="">{profileTypeText}</Text>
            </Box>
            <Box className="profile-info">
              <CopyAccount
                description={profileInfoBank}
                title={profileInfoBankTitle}
              />
              <CopyAccount
                description={profileInfoAgency}
                title={profileInfoAgencyTitle}
              />
              <CopyAccount
                description={profileInfoAccount}
                title={profileInfoAccountTitle}
              />
              <CopyAccount
                description={profileInfoClient}
                title={profileInfoClientTitle}
              />
            </Box>
          </Box>
        </>
      );
    },
    [
      dataComponent,
      inspectClassName,
      planLabel,
      profileDescription,
      profileInfoAccount,
      profileInfoAccountTitle,
      profileInfoAgency,
      profileInfoAgencyTitle,
      profileInfoBank,
      profileInfoBankTitle,
      profileInfoClient,
      profileInfoClientTitle,
      profileName,
      profileTypeText,
    ]
  );

  return renderContent(loading);
}
