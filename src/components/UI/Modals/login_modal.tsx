import CustomModal from "@/components/common/modal";
import LoginForm from "@/forms/login";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const LoginModal = ({ isOpen, onClose }: Props) => {
    return (
        <CustomModal isOpen={isOpen} onClose={onClose} title="Войти в аккаунт">
            <LoginForm onClose={onClose} />
        </CustomModal>
    );
}

export default LoginModal;