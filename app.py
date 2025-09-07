

from flask import Flask, render_template, request, jsonify, session
import requests
import json
from datetime import datetime
import uuid

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'  # Change this in production

# Default API base URL
DEFAULT_API_URL = "https://localhost:5004"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/avatar/register', methods=['POST'])
def register_avatar():
    try:
        data = request.get_json()
        api_url = session.get('api_url', DEFAULT_API_URL)
        
        response = requests.post(
            f"{api_url}/api/avatar/register",
            json=data,
            verify=False,  # For localhost HTTPS
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': 'Registration request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/avatar/authenticate', methods=['POST'])
def authenticate_avatar():
    try:
        data = request.get_json()
        api_url = session.get('api_url', DEFAULT_API_URL)
        
        response = requests.post(
            f"{api_url}/api/avatar/authenticate",
            json=data,
            verify=False,
            timeout=30
        )
        
        result = response.json() if response.content else None
        if response.status_code == 200 and result:
            session['auth_token'] = result.get('result', {}).get('token')
            session['avatar_id'] = result.get('result', {}).get('id')
        
        return jsonify({
            'status': response.status_code,
            'data': result,
            'message': 'Authentication request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/avatar/get-all', methods=['GET'])
def get_all_avatars():
    try:
        api_url = session.get('api_url', DEFAULT_API_URL)
        
        response = requests.get(
            f"{api_url}/api/avatar/get-all",
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': 'Get all avatars request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/avatar/get-by-username/<username>', methods=['GET'])
def get_avatar_by_username(username):
    try:
        api_url = session.get('api_url', DEFAULT_API_URL)
        
        response = requests.get(
            f"{api_url}/api/avatar/get-by-username/{username}",
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': f'Get avatar by username request sent for: {username}'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/nft/load-all-nfts', methods=['GET'])
def load_all_nfts():
    try:
        api_url = session.get('api_url', DEFAULT_API_URL)
        auth_token = session.get('auth_token')
        
        headers = {}
        if auth_token:
            headers['Authorization'] = f'Bearer {auth_token}'
        
        response = requests.get(
            f"{api_url}/api/nft/load-all-nfts",
            headers=headers,
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': 'Load all NFTs request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/nft/load-nft-by-id/<nft_id>', methods=['GET'])
def load_nft_by_id(nft_id):
    try:
        api_url = session.get('api_url', DEFAULT_API_URL)
        auth_token = session.get('auth_token')
        
        headers = {}
        if auth_token:
            headers['Authorization'] = f'Bearer {auth_token}'
        
        response = requests.get(
            f"{api_url}/api/nft/load-nft-by-id/{nft_id}",
            headers=headers,
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': f'Load NFT by ID request sent for: {nft_id}'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/nft/load-all-nfts-for_avatar/<avatar_id>', methods=['GET'])
def load_nfts_for_avatar(avatar_id):
    try:
        api_url = session.get('api_url', DEFAULT_API_URL)
        auth_token = session.get('auth_token')
        
        headers = {}
        if auth_token:
            headers['Authorization'] = f'Bearer {auth_token}'
        
        response = requests.get(
            f"{api_url}/api/nft/load-all-nfts-for_avatar/{avatar_id}",
            headers=headers,
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': f'Load NFTs for avatar request sent for: {avatar_id}'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/nft/mint-nft', methods=['POST'])
def mint_nft():
    try:
        data = request.get_json()
        api_url = session.get('api_url', DEFAULT_API_URL)
        auth_token = session.get('auth_token')
        
        headers = {'Content-Type': 'application/json'}
        if auth_token:
            headers['Authorization'] = f'Bearer {auth_token}'
        
        response = requests.post(
            f"{api_url}/api/nft/mint-nft",
            json=data,
            headers=headers,
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': 'Mint NFT request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/nft/send-nft', methods=['POST'])
def send_nft():
    try:
        data = request.get_json()
        api_url = session.get('api_url', DEFAULT_API_URL)
        auth_token = session.get('auth_token')
        
        headers = {'Content-Type': 'application/json'}
        if auth_token:
            headers['Authorization'] = f'Bearer {auth_token}'
        
        response = requests.post(
            f"{api_url}/api/nft/send-nft",
            json=data,
            headers=headers,
            verify=False,
            timeout=30
        )
        
        return jsonify({
            'status': response.status_code,
            'data': response.json() if response.content else None,
            'message': 'Send NFT request sent'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/set-url', methods=['POST'])
def set_api_url():
    try:
        data = request.get_json()
        new_url = data.get('url', '').strip()
        
        if new_url:
            # Remove trailing slash if present
            if new_url.endswith('/'):
                new_url = new_url[:-1]
            session['api_url'] = new_url
            return jsonify({'message': f'API URL updated to: {new_url}'})
        else:
            return jsonify({'error': 'URL cannot be empty'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/get-current-url', methods=['GET'])
def get_current_url():
    return jsonify({'url': session.get('api_url', DEFAULT_API_URL)})

if __name__ == '__main__':
    print("=" * 50)
    print("OASIS API Web Client")
    print("=" * 50)
    
    # Try different ports in order
    ports_to_try = [777]
    
    for port in ports_to_try:
        try:
            print(f"Attempting to start server on port {port}...")
            print(f"Open your browser to: http://localhost:{port}")
            print("Press Ctrl+C to stop the server")
            print("-" * 50)
            
            app.run(
                debug=False,  # Disable debug mode for stability
                host='0.0.0.0',  # Allow77  connections from any IP
                port=port,
                use_reloader=False  # Disable auto-reloader
            )
            break  # If we get here, server started successfully
            
        except OSError as e:
            if "Address already in use" in str(e) or "address already in use" in str(e):
                print(f"Port {port} is already in use, trying next port...")
                continue
            else:
                print(f"Error on port {port}: {e}")
                continue
        except Exception as e:
            print(f"Unexpected error on port {port}: {e}")
            continue
    
    print("Could not start server on any available port.")
    print("Please check if any other applications are using these ports.")
