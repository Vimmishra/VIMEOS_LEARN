/*


import CommonForm from "@/components/common-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { signInFormControls, signUpFormControls } from "@/config"
import { AuthContext } from "@/context/auth-context"
import { GraduationCap } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"




const AuthPage = () => {
    const [activeTab, setActiveTab] = useState('signin');
    const {
        signInFormData, setSignInFormData,
        signUpFormData, setSignUpFormData,
        handleRegisterUser, handleLoginUser,
    } = useContext(AuthContext)

    const navigate = useNavigate();

    function checkIfSignInFormIsValid() {
        return signInFormData && signInFormData.userEmail !== '' &&
            signInFormData.password !== ''
    }





    function checkIfSignUpFormIsValid() {

const { userEmail, userName, password } = signUpFormData || {};

    const isValidPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);

    return userEmail && userName && isValidPassword;


            



    }



    function handleTabChange(value) {
        setActiveTab(value)
    }

    console.log(signInFormData)



    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-4 lg:px-6 h-14 flex items-center border-b">
                <Link to={"/"} className="flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 mr-4" />
                    <span className="font-extrabold text-xl "><span className="text-orange-500">VIMEOS</span> LEARN</span>
                </Link>
            </header>
            <div className="flex items-center justify-center min-h-screen bg-background">
                <Tabs value={activeTab}
                    defaultValue="signin"
                    onValueChange={handleTabChange}
                    className="w-full max-w-md"
                >

                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value='signin'>Sign In</TabsTrigger>
                        <TabsTrigger value='signup'>Sign Up</TabsTrigger>
                    </TabsList>

                    <TabsContent value='signin'>
                        <Card className="p-6 space-y-4">
                            <CardHeader>
                                <CardTitle>Sign in to your account</CardTitle>
                                <CardDescription>
                                    Enter your Email and Password
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-2">
                                <CommonForm
                                    formControls={signInFormControls}
                                    buttonText={'Sign In'}
                                    formData={signInFormData}
                                    setFormData={setSignInFormData}
                                    isButtonDisabled={!checkIfSignInFormIsValid()}
                                    handleSubmit={handleLoginUser}


                                />

                                <p className="cursor-pointer text-gray-800 hover:text-blue-800" onClick={() => navigate("/forgot-password")}>Forgot password ?</p>



                            </CardContent>


                        </Card>

                    </TabsContent>


                    <TabsContent value='signup'>
                        <Card className="p-6 space-y-4">
                            <CardHeader>
                                <CardTitle>Create a new account</CardTitle>
                                <CardDescription>
                                    Enter your details to get started
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-2">
                                <CommonForm
                                    formControls={signUpFormControls}
                                    buttonText={'Sign Up'}
                                    formData={signUpFormData}
                                    setFormData={setSignUpFormData}
                                    isButtonDisabled={!checkIfSignUpFormIsValid()}
                                    handleSubmit={handleRegisterUser}


                                   


                                />
                            </CardContent>





                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default AuthPage

*/




import CommonForm from "@/components/common-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { signInFormControls, signUpFormControls } from "@/config"
import { AuthContext } from "@/context/auth-context"
import { GraduationCap } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const AuthPage = () => {
    const [activeTab, setActiveTab] = useState('signin');
    const [passwordFeedback, setPasswordFeedback] = useState([]);

    const {
        signInFormData, setSignInFormData,
        signUpFormData, setSignUpFormData,
        handleRegisterUser, handleLoginUser,
    } = useContext(AuthContext)

    const navigate = useNavigate();

    function checkIfSignInFormIsValid() {
        return signInFormData && signInFormData.userEmail !== '' &&
            signInFormData.password !== ''
    }

    function getPasswordFeedback(password) {
        const feedback = [];

        if (!password) return [];

        if (password.length < 8) {
            feedback.push("Minimum 8 characters");
        }
        if (!/[a-z]/.test(password)) {
            feedback.push("Add a lowercase letter");
        }
        if (!/[A-Z]/.test(password)) {
            feedback.push("Add an uppercase letter");
        }
        if (!/\d/.test(password)) {
            feedback.push("Add a number");
        }
        if (!/[\W_]/.test(password)) {
            feedback.push("Add a special character");
        }

        return feedback;
    }

    function checkIfSignUpFormIsValid() {
        const { userEmail, userName, password } = signUpFormData || {};
        const isValidPassword = getPasswordFeedback(password || '').length === 0;

        return userEmail && userName && isValidPassword;
    }

    function handleTabChange(value) {
        setActiveTab(value);
    }

    useEffect(() => {
        const feedback = getPasswordFeedback(signUpFormData.password || '');
        setPasswordFeedback(feedback);
    }, [signUpFormData.password]);

    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-4 lg:px-6 h-14 flex items-center border-b">
                <Link to={"/"} className="flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 mr-4" />
                    <span className="font-extrabold text-xl ">
                        <span className="text-orange-500">VIMEOS</span> LEARN
                    </span>
                </Link>
            </header>
            <div className="flex items-center justify-center min-h-screen bg-background">
                <Tabs
                    value={activeTab}
                    defaultValue="signin"
                    onValueChange={handleTabChange}
                    className="w-full max-w-md"
                >
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value='signin'>Sign In</TabsTrigger>
                        <TabsTrigger value='signup'>Sign Up</TabsTrigger>
                    </TabsList>

                    <TabsContent value='signin'>
                        <Card className="p-6 space-y-4">
                            <CardHeader>
                                <CardTitle>Sign in to your account</CardTitle>
                                <CardDescription>
                                    Enter your Email and Password
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-2">
                                <CommonForm
                                    formControls={signInFormControls}
                                    buttonText={'Sign In'}
                                    formData={signInFormData}
                                    setFormData={setSignInFormData}
                                    isButtonDisabled={!checkIfSignInFormIsValid()}
                                    handleSubmit={handleLoginUser}
                                />

                                <p className="cursor-pointer text-gray-800 hover:text-blue-800" onClick={() => navigate("/forgot-password")}>
                                    Forgot password?
                                </p>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value='signup'>
                        <Card className="p-6 space-y-4">
                            <CardHeader>
                                <CardTitle>Create a new account</CardTitle>
                                <CardDescription>
                                    Enter your details to get started
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-2">
                                <CommonForm
                                    formControls={signUpFormControls}
                                    buttonText={'Sign Up'}
                                    formData={signUpFormData}
                                    setFormData={setSignUpFormData}
                                    isButtonDisabled={!checkIfSignUpFormIsValid()}
                                    handleSubmit={handleRegisterUser}
                                />

                                {passwordFeedback.length > 0 && (
                                    <ul className="text-sm text-red-600 list-disc pl-4 space-y-1">
                                        {passwordFeedback.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default AuthPage;
