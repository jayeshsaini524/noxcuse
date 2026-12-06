import React, { useState, useEffect, useMemo } from 'react';

// --- CONFIGURATION AND UTILITIES ---
// Mock API URL - Assumes Spring Boot is running on localhost:8080
const API_BASE_URL = 'http://localhost:8080/api/users';

// Helper to calculate BMI
const calculateBMI = (weightKg, heightCm) => {
    if (!weightKg || !heightCm) return null;
    const heightM = heightCm / 100;
    return (weightKg / (heightM * heightM)).toFixed(2);
};

// --- API Mocking Functions ---
const mockSaveProfile = async (userId, profileData) => {
    console.log(`[API Mock] POST ${API_BASE_URL}/${userId}/profile`, profileData);
    await new Promise(resolve => setTimeout(resolve, 800));
    localStorage.setItem(`noxcuse_profile_${userId}`, JSON.stringify(profileData));
    return { 
        ...profileData, 
        id: "mock-db-id-" + Math.random().toString(36).substring(7),
        publicUserId: userId
    };
};

const mockFetchProfile = async (userId) => {
    console.log(`[API Mock] GET ${API_BASE_URL}/${userId}/profile`);
    await new Promise(resolve => setTimeout(resolve, 500));
    const profileJson = localStorage.getItem(`noxcuse_profile_${userId}`);
    if (profileJson) {
        return JSON.parse(profileJson);
    }
    return null;
};

// --- INLINE STYLES DEFINITION ---
const colors = {
    darkBg: '#111827',      // Gray 900
    cardBg: '#1f2937',      // Gray 800
    inputBg: '#374151',     // Gray 700
    primary: '#10b981',     // Green 500
    primaryDark: '#059669', // Green 600
    error: '#dc2626',       // Red 600
    warning: '#f59e0b',     // Yellow 500
    grayText: '#9ca3af',    // Gray 400
};

const commonStyles = {
    screenContainer: {
        minHeight: '100vh',
        backgroundColor: colors.darkBg,
        color: '#ffffff',
        fontFamily: 'Inter, sans-serif',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '32px',
    },
    card: {
        backgroundColor: colors.cardBg,
        padding: '40px',
        borderRadius: '24px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4)',
        borderTop: `4px solid ${colors.primaryDark}`,
        width: '100%',
        maxWidth: '512px',
    },
    button: {
        width: '100%',
        padding: '12px 16px',
        fontWeight: 'bold',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.3s, opacity 0.3s',
        color: '#ffffff',
    },
    input: {
        width: '100%',
        padding: '12px',
        backgroundColor: colors.inputBg,
        borderRadius: '8px',
        color: '#ffffff',
        border: '1px solid transparent',
        boxSizing: 'border-box',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    messageBox: {
        padding: '12px',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '24px',
        border: `1px solid ${colors.primaryDark}`,
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        color: colors.primary,
    },
};

// --- COMPONENTS ---

const BodyTypeSelection = ({ description, type, onClick, isSelected }) => {
    const [isHovered, setIsHovered] = useState(false);

    const baseStyle = {
        padding: '24px',
        borderRadius: '12px',
        border: `2px solid ${colors.inputBg}`,
        transition: 'border-color 0.2s, background-color 0.2s',
        cursor: 'pointer',
        backgroundColor: colors.cardBg,
        display: 'flex',
        flexDirection: 'column',
    };

    const selectedStyle = {
        borderColor: colors.primary,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    };

    const hoverStyle = {
        borderColor: colors.primaryDark,
        backgroundColor: colors.inputBg,
    };

    return (
        <div 
            onClick={() => onClick(type)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ 
                ...baseStyle,
                ...(isSelected ? selectedStyle : {}),
                ...(!isSelected && isHovered ? hoverStyle : {})
            }}
        >
            <div style={{ fontWeight: 'bold', fontSize: '18px', color: colors.primary }}>{type}</div>
            <p style={{ fontSize: '14px', color: colors.grayText, marginTop: '4px' }}>{description}</p>
        </div>
    );
};

const DashboardView = ({ userId, userProfile, setMessage }) => {
    const handleMockDailyPost = async () => {
        setMessage('Simulating daily post API call...');
        const postData = {
            date: new Date().toISOString().substring(0, 10),
            timestamp: new Date().toISOString(),
            photoUrl: "http://mockurl.com/daily-photo.jpg",
        };
        await new Promise(resolve => setTimeout(resolve, 800));
        setMessage(`Mock Post Success! Consistency point logged for ${postData.date}. Check console for mock API call.`);
        console.log(`[API Mock] POST ${API_BASE_URL}/${userId}/post`, postData);
    };

    const primaryButtonStyle = {
        ...commonStyles.button,
        backgroundColor: colors.primaryDark,
        boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.06), 0 0 10px ${colors.primaryDark}40`,
        marginTop: '24px',
    };
    
    const dangerButtonStyle = {
        ...commonStyles.button,
        backgroundColor: colors.error,
        marginTop: '24px',
    };
    
    const sectionStyle = {
        padding: '24px',
        backgroundColor: colors.inputBg,
        borderRadius: '12px',
        marginTop: '24px',
    };

    return (
        <div style={{ paddingBottom: '24px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '800', color: colors.primary, marginBottom: '16px' }}>Welcome back, {userProfile?.name}!</h2>
            <p style={{ fontSize: '18px', color: colors.grayText, marginBottom: '24px' }}>Your profile is configured for the **Spring Boot API**.</p>
            
            <button
                onClick={handleMockDailyPost}
                style={primaryButtonStyle}
            >
                📸 Simulate Daily Progress Post
            </button>

            <div style={sectionStyle}>
                <h3 style={{ fontSize: '22px', fontWeight: '600', color: '#ffffff', borderBottom: `1px solid ${colors.inputBg}`, paddingBottom: '8px', marginBottom: '12px' }}>Profile Overview</h3>
                <div style={{ color: colors.grayText, lineHeight: '1.6' }}>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <strong style={{ color: '#ffffff' }}>User ID:</strong> 
                        <span style={{ fontSize: '12px', color: colors.warning, wordBreak: 'break-all', marginLeft: '8px' }}>{userId}</span>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <strong style={{ color: '#ffffff' }}>Body Type:</strong> 
                        <span style={{ color: '#ffffff', fontWeight: '500', marginLeft: '8px' }}>{userProfile.bodyType}</span>
                    </p>
                    <p style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ color: '#ffffff' }}>BMI:</strong> 
                        <span style={{ color: '#ffffff', fontWeight: '500', marginLeft: '8px' }}>{userProfile.bmi}</span>
                    </p>
                    <p style={{ fontSize: '12px', color: colors.error, marginTop: '16px', backgroundColor: 'rgba(220, 38, 38, 0.1)', padding: '8px', borderRadius: '4px' }}>
                       Note: **You need to run the Spring Boot backend** to make real API calls instead of these mocks.
                    </p>
                </div>
            </div>

            <button 
                type="button" 
                onClick={() => {
                    localStorage.removeItem('noxcuse_mock_user_id');
                    localStorage.removeItem(`noxcuse_profile_${userId}`);
                    window.location.reload();
                }}
                style={dangerButtonStyle}
            >
                Reset Session & Start Setup Again
            </button>
        </div>
    );
}

// --- MAIN APP COMPONENT ---
const App = () => {
    // Simulated Auth State 
    const [userId, setUserId] = useState(null);
    const [loadingAuth, setLoadingAuth] = useState(true);

    // App State
    const [userProfile, setUserProfile] = useState(null);
    const [setupStep, setSetupStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', age: 0, weight: 0, height: 0, bodyType: '', pastExperience: ''
    });
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    
    // --- AUTH AND INITIAL LOAD SIMULATION ---
    useEffect(() => {
        let currentUserId = localStorage.getItem('noxcuse_mock_user_id');
        if (!currentUserId) {
            currentUserId = 'user-' + Math.random().toString(36).substring(2, 9);
            localStorage.setItem('noxcuse_mock_user_id', currentUserId);
        }
        setUserId(currentUserId);
        
        const fetchProfile = async () => {
            const profileData = await mockFetchProfile(currentUserId);
            if (profileData) {
                setUserProfile(profileData);
                setSetupStep(4); 
                setFormData(profileData);
            } else {
                setUserProfile(null);
                setSetupStep(1);
            }
            setLoadingAuth(false);
        };
        
        fetchProfile();
    }, []);

    // Derived State
    const bmi = useMemo(() => calculateBMI(formData.weight, formData.height), [formData.weight, formData.height]);

    // --- HANDLERS ---
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value
        }));
    };

    const handleNext = () => {
        setSetupStep(prev => prev < 3 ? prev + 1 : prev);
    };

    const handleBack = () => {
        setSetupStep(prev => prev > 1 ? prev - 1 : prev);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userId) {
            setMessage('Error: User ID is missing.');
            return;
        }

        setSaving(true);
        setMessage('');

        const profileData = { ...formData, bmi: bmi, createdAt: new Date().toISOString() };

        try {
            await mockSaveProfile(userId, profileData);
            setUserProfile(profileData);
            setSetupStep(4);
            setMessage('Profile successfully saved via mock Spring Boot API!');
        } catch (error) {
            console.error("Error saving profile:", error);
            setMessage(`Error saving profile: ${error.message}`);
        } finally {
            setSaving(false);
        }
    };

    // --- RENDER FUNCTIONS ---
    
    const renderSetupStep = () => {
        // Shared button styles
        const primaryButton = { ...commonStyles.button, backgroundColor: colors.primaryDark };
        const secondaryButton = { ...commonStyles.button, backgroundColor: colors.inputBg };

        switch (setupStep) {
            case 1:
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffffff' }}>1. Basic Info</h2>
                        <input
                            type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required
                            style={commonStyles.input}
                        />
                        <input
                            type="number" name="age" placeholder="Age" value={formData.age || ''} onChange={handleChange} min="1"
                            style={commonStyles.input}
                        />
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <input
                                type="number" name="weight" placeholder="Weight (kg)" value={formData.weight || ''} onChange={handleChange} min="1"
                                style={{ ...commonStyles.input, width: '50%', marginBottom: '0' }}
                            />
                            <input
                                type="number" name="height" placeholder="Height (cm)" value={formData.height || ''} onChange={handleChange} min="1"
                                style={{ ...commonStyles.input, width: '50%', marginBottom: '0' }}
                            />
                        </div>
                        {formData.weight > 0 && formData.height > 0 && bmi && (
                            <div style={{ textAlign: 'center', fontSize: '14px', color: colors.primary }}>
                                Calculated BMI: **{bmi}**
                            </div>
                        )}
                        <button 
                            type="button" onClick={handleNext} 
                            disabled={!formData.name || formData.age <= 0 || formData.weight <= 0 || formData.height <= 0}
                            style={{ ...primaryButton, opacity: (!formData.name || formData.age <= 0 || formData.weight <= 0 || formData.height <= 0) ? 0.5 : 1 }}
                        >
                            Next: Body Type
                        </button>
                    </div>
                );
            case 2:
                const bodyTypes = [
                    { type: 'Ectomorph', description: 'Lean, light build, difficulty gaining weight.' },
                    { type: 'Mesomorph', description: 'Athletic, solid, strong build.' },
                    { type: 'Endomorph', description: 'Solid, generally rounder build, difficulty losing fat.' },
                ];
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffffff' }}>2. Select Body Type</h2>
                        <p style={{ color: colors.grayText }}>This helps us match you with comparative progress.</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
                            {bodyTypes.map((bt) => (
                                <BodyTypeSelection
                                    key={bt.type} {...bt}
                                    onClick={(type) => setFormData(prev => ({ ...prev, bodyType: type }))}
                                    isSelected={formData.bodyType === bt.type}
                                />
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                            <button type="button" onClick={handleBack} style={secondaryButton}>Back</button>
                            <button 
                                type="button" onClick={handleNext} disabled={!formData.bodyType}
                                style={{ ...primaryButton, opacity: !formData.bodyType ? 0.5 : 1 }}
                            >
                                Next: Experience
                            </button>
                        </div>
                    </div>
                );
            case 3:
                const saveButton = { ...commonStyles.button, backgroundColor: colors.error };
                return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#ffffff' }}>3. Past Experience</h2>
                        <p style={{ color: colors.grayText }}>Tell us briefly about your fitness journey so far.</p>
                        <textarea
                            name="pastExperience" rows="4" value={formData.pastExperience} onChange={handleChange}
                            style={{ ...commonStyles.input, minHeight: '100px', resize: 'vertical' }}
                        />
                        <p style={{ fontSize: '14px', color: colors.warning }}>
                            Note: This completes the profile. The next step would involve photo upload before submitting to the API.
                        </p>
                        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                            <button type="button" onClick={handleBack} style={secondaryButton}>Back</button>
                            <button 
                                type="submit" onClick={handleSubmit} disabled={saving || formData.pastExperience.length < 10}
                                style={{ 
                                    ...saveButton, opacity: (saving || formData.pastExperience.length < 10) ? 0.5 : 1,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}
                            >
                                {saving ? (
                                    <svg style={{ animation: 'spin 1s linear infinite', height: '20px', width: '20px', marginRight: '12px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                ) : 'Complete Setup (NoXcuse!)'}
                            </button>
                        </div>
                    </div>
                );
            case 4: 
                return (
                    <DashboardView 
                        userId={userId} 
                        userProfile={userProfile} 
                        setMessage={setMessage}
                    />
                );
            default:
                return <p style={{ color: colors.error }}>Invalid step.</p>;
        }
    };

    // --- MAIN RENDER ---
    if (loadingAuth || !userId) {
        return (
            <div style={{ ...commonStyles.screenContainer, alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: colors.primary }}>
                    <svg style={{ animation: 'spin 1s linear infinite', height: '24px', width: '24px' }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span style={{ fontSize: '20px' }}>Initializing NoXcuse...</span>
                </div>
                {/* Define the spin animation style globally */}
                <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }
    
    // Main App View
    return (
        <div style={commonStyles.screenContainer}>
            <div style={commonStyles.card}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h1 style={{ fontSize: '48px', fontWeight: '800', color: colors.primary, letterSpacing: '-0.025em' }}>NoXcuse</h1>
                    <p style={{ color: colors.grayText, marginTop: '8px' }}>The consistency-driven fitness social platform.</p>
                </div>
                
                {/* Progress Bar */}
                <div style={{ width: '100%', backgroundColor: colors.inputBg, borderRadius: '9999px', height: '10px', marginBottom: '32px' }}>
                    <div 
                        style={{ 
                            backgroundColor: colors.primary, height: '10px', borderRadius: '9999px', transition: 'width 0.5s ease-out',
                            width: `${(setupStep / 4) * 100}%` 
                        }}
                    ></div>
                </div>

                {/* Message Box */}
                {message && (
                    <div style={commonStyles.messageBox}>
                        {message}
                    </div>
                )}
                
                <form onSubmit={handleSubmit}>
                    {renderSetupStep()}
                </form>
            </div>
        </div>
    );
};

export default App;
