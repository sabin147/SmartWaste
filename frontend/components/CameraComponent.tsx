import { CameraType, CameraView } from "expo-camera";
import { useRef, forwardRef } from "react";
import { Pressable, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import styles from "../styles/styles";

interface CameraComponentProps {
  facing: CameraType;
  takePicture: () => void;
  toggleFacing: () => void;
  pickImage: () => void;
}

const CameraComponent = forwardRef<CameraView, CameraComponentProps>(
  ({ facing, takePicture, toggleFacing, pickImage }, ref) => {
    return (
      <CameraView
        style={styles.camera}
        ref={ref}
        mode={"picture"}
        facing={facing}
        mute={false}
        responsiveOrientationWhenOrientationLocked
      >
        <View style={styles.shutterContainer}>
          <Pressable onPress={pickImage}>
            <FontAwesome6 name="images" size={32} color="white" />
          </Pressable>
          <Pressable onPress={takePicture}>
            {({ pressed }) => (
              <View style={[styles.shutterBtn, { opacity: pressed ? 0.5 : 1 }]}>
                <View
                  style={[styles.shutterBtnInner, { backgroundColor: "white" }]}
                />
              </View>
            )}
          </Pressable>
          <Pressable onPress={toggleFacing}>
            <FontAwesome6 name="rotate-left" size={32} color="white" />
          </Pressable>
        </View>
      </CameraView>
    );
  }
);

export default CameraComponent;
